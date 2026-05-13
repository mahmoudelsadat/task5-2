import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { Tool } from '@langchain/core/tools';
import logger from '../logger.js';

// Define Workflow Planning Tool
class WorkflowPlanningTool extends Tool {
  name = 'create_travel_plan';
  description =
    'Analyzes travel requirements and creates a structured travel planning workflow with actionable steps';

  async _call(input) {
    try {
      const planningDetails = JSON.parse(input);

      // Create a structured travel plan
      const plan = {
        trip_id: `TRIP-${Date.now()}`,
        created_at: new Date().toISOString(),
        summary: planningDetails.summary || 'Travel Planning',
        phases: [
          {
            phase: 1,
            title: 'Research & Preparation',
            duration: '1-2 weeks before',
            tasks: [
              'Research destination attractions and weather',
              'Check passport validity',
              'Review visa requirements',
              'Set budget allocation',
            ],
          },
          {
            phase: 2,
            title: 'Booking',
            duration: '2-4 weeks before',
            tasks: [
              'Book flights based on schedule and budget',
              'Reserve hotels matching preferences',
              'Book activities or tours if needed',
              'Arrange ground transportation',
            ],
          },
          {
            phase: 3,
            title: 'Final Preparations',
            duration: '1 week before',
            tasks: [
              'Confirm all reservations',
              'Pack luggage strategically',
              'Arrange travel insurance',
              'Set up traveler notifications',
            ],
          },
          {
            phase: 4,
            title: 'Travel',
            duration: 'Trip duration',
            tasks: [
              'Depart on schedule',
              'Check into accommodations',
              'Explore destination',
              'Document memories',
            ],
          },
        ],
        estimated_workflow_steps: 15,
      };

      return JSON.stringify(plan, null, 2);
    } catch (error) {
      logger.error('Error creating travel plan:', error);
      return JSON.stringify({ error: 'Failed to create travel plan' });
    }
  }
}

// Define Itinerary Generation Tool
class ItineraryGenerationTool extends Tool {
  name = 'generate_itinerary';
  description = 'Generates a day-by-day itinerary for the travel period';

  async _call(input) {
    try {
      const { destination, duration, trip_style } = JSON.parse(input);

      const itinerary = {
        destination,
        duration: `${duration} days`,
        trip_style: trip_style || 'balanced',
        days: Array.from({ length: parseInt(duration) }, (_, i) => ({
          day: i + 1,
          title: `Day ${i + 1} in ${destination}`,
          activities: [
            `Morning: Breakfast and local exploration`,
            `Afternoon: Visit major attractions`,
            `Evening: Dining and entertainment`,
          ],
          estimated_cost: 150,
        })),
      };

      return JSON.stringify(itinerary, null, 2);
    } catch (error) {
      logger.error('Error generating itinerary:', error);
      return JSON.stringify({ error: 'Failed to generate itinerary' });
    }
  }
}

export async function initializePlannerAgent() {
  const model = new ChatGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
    modelName: process.env.GEMINI_MODEL,
    temperature: 0.8,
  });

  const tools = [new WorkflowPlanningTool(), new ItineraryGenerationTool()];

  const agentExecutor = {
    tools,
    model,
    name: 'planner_agent',
    async run(input) {
      logger.info(`Planner Agent processing: ${input}`);
      try {
        const prompt = `You are an expert travel planner and organizer. Your role is to help users create comprehensive travel plans and workflows.

When a user describes their travel needs, use the available tools to:
1. Create a detailed travel planning workflow using create_travel_plan tool
2. Generate a day-by-day itinerary using generate_itinerary tool
3. Break down the travel preparation into manageable phases
4. Provide step-by-step actionable guidance

Always structure responses clearly with phases, timelines, and specific action items.

User Request: ${input}`;

        const response = await model.invoke(prompt);
        logger.info('Planner Agent response generated');
        return response.content;
      } catch (error) {
        logger.error('Planner Agent error:', error);
        throw error;
      }
    },
  };

  return agentExecutor;
}
