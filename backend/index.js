import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { v4 as uuidv4 } from 'uuid';
import logger from './logger.js';
import consumptionTracker from './consumptionTracker.js';
import { initializePlannerAgent } from './agents/plannerAgent.js';
import { initializeFlightAgent } from './agents/flightAgent.js';
import { initializeHotelAgent } from './agents/hotelAgent.js';
import { initializeReviewsAgent } from './agents/reviewsAgent.js';
import { initializeSupervisorAgent } from './supervisor/supervisorAgent.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  })
);
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));

// Global state for agents
let agents = {};
let supervisorAgent = null;

// Initialize all agents
async function initializeAgents() {
  try {
    logger.info('Initializing all agents...');

    agents.planner_agent = await initializePlannerAgent();
    agents.flight_agent = await initializeFlightAgent();
    agents.hotel_agent = await initializeHotelAgent();
    agents.reviews_agent = await initializeReviewsAgent();
    supervisorAgent = await initializeSupervisorAgent();

    logger.info('All agents initialized successfully');
    logger.info(`Available agents: ${Object.keys(agents).join(', ')}`);
  } catch (error) {
    logger.error('Failed to initialize agents:', error);
    process.exit(1);
  }
}

// Routes

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    agents: Object.keys(agents),
  });
});

/**
 * Get available agents
 */
app.get('/api/agents', (req, res) => {
  res.json({
    agents: Object.keys(agents),
    supervisor: supervisorAgent ? 'available' : 'unavailable',
  });
});

/**
 * Supervisor Mode: Automatic orchestration
 */
app.post('/api/supervisor/query', async (req, res) => {
  const { query } = req.body;
  const sessionId = uuidv4();

  if (!query || query.trim() === '') {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    logger.info(`[${sessionId}] Supervisor query received: ${query.substring(0, 100)}...`);

    const result = await supervisorAgent.executeWorkflow(query, agents, 'supervisor');

    logger.info(`[${sessionId}] Supervisor workflow completed`);

    res.json({
      session_id: sessionId,
      query,
      ...result,
    });
  } catch (error) {
    logger.error(`[${sessionId}] Supervisor query error:`, error);
    res.status(500).json({
      session_id: sessionId,
      error: 'Failed to process query',
      details: error.message,
    });
  }
});

/**
 * Manual Mode: Direct agent interaction
 */
app.post('/api/manual/agent/:agentName', async (req, res) => {
  const { agentName } = req.params;
  const { query } = req.body;
  const sessionId = uuidv4();

  if (!query || query.trim() === '') {
    return res.status(400).json({ error: 'Query is required' });
  }

  if (!agents[agentName]) {
    return res.status(404).json({
      error: `Agent not found: ${agentName}`,
      available_agents: Object.keys(agents),
    });
  }

  try {
    logger.info(
      `[${sessionId}] Manual query to ${agentName}: ${query.substring(0, 100)}...`
    );

    const response = await agents[agentName].run(query);

    logger.info(`[${sessionId}] Agent response generated`);

    res.json({
      session_id: sessionId,
      agent: agentName,
      query,
      response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error(`[${sessionId}] Manual query error:`, error);
    res.status(500).json({
      session_id: sessionId,
      error: 'Failed to process query',
      details: error.message,
    });
  }
});

/**
 * Request routing suggestion (what agents should handle this request?)
 */
app.post('/api/analyze-request', async (req, res) => {
  const { query } = req.body;
  const sessionId = uuidv4();

  if (!query || query.trim() === '') {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    logger.info(`[${sessionId}] Analyzing request for routing`);

    const analysis = await supervisorAgent.analyzeRequest(query);

    res.json({
      session_id: sessionId,
      analysis,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    logger.error(`[${sessionId}] Analysis error:`, error);
    res.status(500).json({
      session_id: sessionId,
      error: 'Failed to analyze request',
      details: error.message,
    });
  }
});

/**
 * Batch processing: Run multiple specific agents
 */
app.post('/api/batch-agents', async (req, res) => {
  const { query, agents: requestedAgents } = req.body;
  const sessionId = uuidv4();

  if (!query || query.trim() === '') {
    return res.status(400).json({ error: 'Query is required' });
  }

  if (!requestedAgents || !Array.isArray(requestedAgents) || requestedAgents.length === 0) {
    return res.status(400).json({ error: 'At least one agent must be specified' });
  }

  try {
    logger.info(`[${sessionId}] Batch query to agents: ${requestedAgents.join(', ')}`);

    const results = {};
    for (const agentName of requestedAgents) {
      if (!agents[agentName]) {
        logger.warn(`[${sessionId}] Agent not found: ${agentName}`);
        results[agentName] = null;
        continue;
      }

      try {
        results[agentName] = await agents[agentName].run(query);
      } catch (error) {
        logger.error(`[${sessionId}] Error with agent ${agentName}:`, error.message);
        results[agentName] = `Error: ${error.message}`;
      }
    }

    logger.info(`[${sessionId}] Batch processing complete`);

    res.json({
      session_id: sessionId,
      query,
      agents: requestedAgents,
      results,
      timestamp: new Date().toISOString(),
      consumption: consumptionTracker.getSummary(),
    });
  } catch (error) {
    logger.error(`[${sessionId}] Batch query error:`, error);
    res.status(500).json({
      session_id: sessionId,
      error: 'Failed to process batch query',
      details: error.message,
    });
  }
});

/**
 * Get consumption metrics
 */
app.get('/api/consumption/metrics', (req, res) => {
  consumptionTracker.recordRequest('/api/consumption/metrics', 'GET');
  res.json(consumptionTracker.getMetrics());
});

/**
 * Get consumption summary
 */
app.get('/api/consumption/summary', (req, res) => {
  consumptionTracker.recordRequest('/api/consumption/summary', 'GET');
  res.json(consumptionTracker.getSummary());
});

/**
 * Reset consumption metrics (admin only)
 */
app.post('/api/consumption/reset', (req, res) => {
  const adminKey = req.headers['x-admin-key'];
  if (adminKey !== process.env.ADMIN_KEY && process.env.ADMIN_KEY !== 'admin') {
    return res.status(403).json({ error: 'Unauthorized' });
  }

  consumptionTracker.resetMetrics();
  res.json({ status: 'Metrics reset successfully' });
});

/**
 * Error handling middleware
 */
app.use((err, req, res, next) => {
  logger.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    details: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
  });
});

// Start server
async function startServer() {
  try {
    // Initialize agents first
    await initializeAgents();

    app.listen(PORT, () => {
      logger.info(`
╔══════════════════════════════════════════════════════════════════╗
║         Travel Agent System - Backend Server Started             ║
╚══════════════════════════════════════════════════════════════════╝
      
      Server running on: http://localhost:${PORT}
      Environment: ${process.env.NODE_ENV || 'development'}
      Model: ${process.env.GEMINI_MODEL}
      
      Available Endpoints:
      - GET  /health                    : Health check
      - GET  /api/agents               : List available agents
      - POST /api/supervisor/query     : Supervisor mode (auto routing)
      - POST /api/manual/agent/:name   : Manual mode (specific agent)
      - POST /api/analyze-request      : Request routing analysis
      - POST /api/batch-agents         : Batch agent invocation
      
      Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3000'}
      `);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

// Handle graceful shutdown
process.on('SIGINT', () => {
  logger.info('Shutting down gracefully...');
  process.exit(0);
});
