import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { Tool } from '@langchain/core/tools';
import { searchFlights, getAirlineReviews } from '../tools/travelData.js';
import logger from '../logger.js';

// Define Flight Search Tool
class FlightSearchTool extends Tool {
  name = 'search_flights';
  description =
    'Search for available flights with filtering by departure, arrival, date, budget, and max duration';

  async _call(input) {
    try {
      const { departure, arrival, date, budget, max_duration } = JSON.parse(input);
      const flights = searchFlights(departure, arrival, date, budget, max_duration);
      return JSON.stringify(flights, null, 2);
    } catch (error) {
      logger.error('Error in flight search:', error);
      return JSON.stringify({ error: 'Failed to search flights' });
    }
  }
}

// Define Airline Review Tool
class AirlineReviewTool extends Tool {
  name = 'get_airline_reviews';
  description = 'Get reviews and ratings for specific airlines';

  async _call(input) {
    try {
      const { airline } = JSON.parse(input);
      const reviews = getAirlineReviews(airline);
      return JSON.stringify(reviews, null, 2);
    } catch (error) {
      logger.error('Error getting airline reviews:', error);
      return JSON.stringify({ error: 'Failed to get airline reviews' });
    }
  }
}

export async function initializeFlightAgent() {
  const model = new ChatGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
    modelName: process.env.GEMINI_MODEL,
    temperature: 0.7,
  });

  const tools = [new FlightSearchTool(), new AirlineReviewTool()];

  const agentExecutor = {
    tools,
    model,
    name: 'flight_agent',
    async run(input) {
      logger.info(`Flight Agent processing: ${input}`);
      try {
        const prompt = `You are an expert flight search assistant. Your role is to help users find the best flights based on their preferences.

When a user asks about flights, use the available tools to:
1. Search for flights using search_flights tool
2. Get airline reviews using get_airline_reviews tool
3. Compare options and recommend the best flights

Always provide clear, actionable recommendations with prices, duration, and ratings.

User Request: ${input}`;

        const response = await model.invoke(prompt);
        logger.info('Flight Agent response generated');
        return response.content;
      } catch (error) {
        logger.error('Flight Agent error:', error);
        throw error;
      }
    },
  };

  return agentExecutor;
}
