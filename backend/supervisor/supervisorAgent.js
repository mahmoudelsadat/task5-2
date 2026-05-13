import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import logger from '../logger.js';
import consumptionTracker from '../consumptionTracker.js';
import crypto from 'crypto';

export async function initializeSupervisorAgent() {
  const model = new ChatGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
    modelName: process.env.GEMINI_MODEL,
    temperature: 0.5, // Lower temperature for more consistent routing
  });

  const agentExecutor = {
    model,
    name: 'supervisor_agent',

    /**
     * Generate query hash for caching
     */
    _getQueryHash(text) {
      return crypto.createHash('md5').update(text.toLowerCase().trim()).digest('hex');
    },

    /**
     * Analyze user request and determine which agents to invoke
     * OPTIMIZED: Uses keyword-based routing with cache, minimal LLM usage
     */
    async analyzeRequest(userRequest) {
      logger.info(`Supervisor analyzing request: ${userRequest.substring(0, 100)}...`);

      // Try cache first
      const queryHash = this._getQueryHash(userRequest);
      const cached = consumptionTracker.getFromCache(queryHash);
      if (cached) {
        logger.debug('Using cached analysis');
        return cached;
      }

      // Use keyword-based routing (minimal tokens)
      const analysis = this._getDefaultAnalysis(userRequest);
      
      // Store in cache
      consumptionTracker.setInCache(queryHash, analysis);
      consumptionTracker.recordLLMCall('supervisor_analyze', userRequest.length, 200);

      return analysis;

    /**
     * Smart routing based on keywords (OPTIMIZED)
     */
    _getDefaultAnalysis(userRequest) {
      const request = userRequest.toLowerCase();
      const requiredAgents = new Set();

      // Enhanced keyword matching
      if (
        request.includes('plan') ||
        request.includes('itinerary') ||
        request.includes('organize') ||
        request.includes('schedule')
      ) {
        requiredAgents.add('planner_agent');
      }

      if (
        request.includes('flight') ||
        request.includes('airline') ||
        request.includes('airport') ||
        request.includes('fly') ||
        request.includes('departure') ||
        request.includes('arrival')
      ) {
        requiredAgents.add('flight_agent');
      }

      if (
        request.includes('hotel') ||
        request.includes('accommodation') ||
        request.includes('stay') ||
        request.includes('room') ||
        request.includes('motel')
      ) {
        requiredAgents.add('hotel_agent');
      }

      if (
        request.includes('review') ||
        request.includes('rating') ||
        request.includes('opinion') ||
        request.includes('best') ||
        request.includes('recommend')
      ) {
        requiredAgents.add('reviews_agent');
      }

      // Default: invoke all agents for comprehensive planning
      if (requiredAgents.size === 0) {
        requiredAgents.add('planner_agent');
        requiredAgents.add('flight_agent');
        requiredAgents.add('hotel_agent');
      }

      return {
        required_agents: Array.from(requiredAgents),
        reasoning: 'Keyword-based agent selection',
        focus_areas: ['travel'],
        user_intent: 'Travel assistance',
      };
    },

    /**
     * Orchestrate multiple agents (OPTIMIZED)
     */
    async orchestrateAgents(userRequest, agents, selectedAgents = null) {
      logger.info(`Supervisor orchestrating agents for request`);

      // Get agent analysis
      const analysis = await this.analyzeRequest(userRequest);
      const agentsToInvoke = selectedAgents || analysis.required_agents;

      logger.info(`Invoking agents: ${agentsToInvoke.join(', ')}`);

      const results = {};
      
      // OPTIMIZED: Parallel execution with error isolation
      const promises = agentsToInvoke.map(async (agentName) => {
        try {
          const agent = agents[agentName];
          if (!agent) {
            logger.warn(`Agent not found: ${agentName}`);
            return [agentName, null];
          }

          logger.info(`Invoking ${agentName}...`);
          const result = await agent.run(userRequest);
          
          // Track consumption
          consumptionTracker.recordLLMCall(agentName, userRequest.length, result.length);
          
          return [agentName, result];
        } catch (error) {
          logger.error(`Error invoking ${agentName}:`, error.message);
          return [agentName, `Error: ${error.message}`];
        }
      });

      const responses = await Promise.all(promises);
      responses.forEach(([agentName, response]) => {
        results[agentName] = response;
      });

      return results;
    },

    /**
     * Synthesize responses from multiple agents (OPTIMIZED - LIGHTER)
     */
    async synthesizeResponses(userRequest, agentResults) {
      logger.info('Supervisor synthesizing agent responses');

      const agentOutputs = Object.entries(agentResults)
        .filter(([_, response]) => response) // Remove errors
        .map(([agentName, response]) => `${agentName}: ${response.substring(0, 300)}`) // Truncate
        .join('\n\n');

      // OPTIMIZED: Much shorter synthesis prompt
      const synthesisPrompt = `Combine these travel agent responses into one clear answer:

Request: ${userRequest.substring(0, 150)}

Responses:
${agentOutputs}

Summary (max 200 words):`;

      try {
        const response = await model.invoke(synthesisPrompt);
        logger.info('Response synthesis complete');
        
        // Track consumption
        consumptionTracker.recordLLMCall(
          'supervisor_synthesize',
          synthesisPrompt.length,
          response.content.length
        );
        
        return response.content;
      } catch (error) {
        logger.error('Error synthesizing responses:', error);
        return `Summary:\n${agentOutputs}`;
      }
    },

    /**
     * Execute complete supervisor workflow
     */
    async executeWorkflow(userRequest, agents, mode = 'supervisor') {
      logger.info(`Executing supervisor workflow in ${mode} mode`);
      
      // Track request
      consumptionTracker.recordRequest(`/api/supervisor/query`, 'POST');

      try {
        // Step 1: Analyze request
        const analysis = await this.analyzeRequest(userRequest);
        logger.info(`Request analysis: ${analysis.user_intent}`);

        // Step 2: Orchestrate agents
        const agentResults = await this.orchestrateAgents(
          userRequest,
          agents,
          mode === 'manual' ? null : undefined
        );

        // Step 3: Synthesize responses
        const finalResponse = await this.synthesizeResponses(userRequest, agentResults);

        return {
          success: true,
          analysis,
          agent_results: agentResults,
          synthesized_response: finalResponse,
          timestamp: new Date().toISOString(),
          consumption: consumptionTracker.getSummary(),
        };
      } catch (error) {
        logger.error('Supervisor workflow error:', error);
        return {
          success: false,
          error: error.message,
          timestamp: new Date().toISOString(),
          consumption: consumptionTracker.getSummary(),
        };
      }
    },
  };

  return agentExecutor;
}
