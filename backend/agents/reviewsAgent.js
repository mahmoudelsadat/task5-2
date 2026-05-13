import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { Tool } from '@langchain/core/tools';
import {
  getDestinationReviews,
  getAirlineReviews,
  simulatedReviews,
} from '../tools/travelData.js';
import logger from '../logger.js';

// Define Destination Reviews Tool
class DestinationReviewsTool extends Tool {
  name = 'get_destination_reviews';
  description = 'Get reviews and ratings for travel destinations';

  async _call(input) {
    try {
      const { destination } = JSON.parse(input);
      const reviews = getDestinationReviews(destination);
      return JSON.stringify(reviews, null, 2);
    } catch (error) {
      logger.error('Error getting destination reviews:', error);
      return JSON.stringify({ error: 'Failed to get destination reviews' });
    }
  }
}

// Define Airline Reviews Tool
class AirlineReviewsTool extends Tool {
  name = 'get_airline_reviews';
  description = 'Get reviews and ratings for airlines';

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

// Define Hotel Reviews Tool
class HotelReviewsTool extends Tool {
  name = 'get_hotel_reviews';
  description = 'Get reviews and ratings for hotels by city';

  async _call(input) {
    try {
      const { city } = JSON.parse(input);
      // Return sample reviews for the city
      const sampleReviews = {
        city,
        average_rating: 4.5,
        total_reviews: 2500,
        reviews: [
          'Excellent location with amazing views',
          'Great customer service and clean rooms',
          'Good value for money',
          'Would definitely stay again',
        ],
      };
      return JSON.stringify(sampleReviews, null, 2);
    } catch (error) {
      logger.error('Error getting hotel reviews:', error);
      return JSON.stringify({ error: 'Failed to get hotel reviews' });
    }
  }
}

export async function initializeReviewsAgent() {
  const model = new ChatGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
    modelName: process.env.GEMINI_MODEL,
    temperature: 0.7,
  });

  const tools = [
    new DestinationReviewsTool(),
    new AirlineReviewsTool(),
    new HotelReviewsTool(),
  ];

  const agentExecutor = {
    tools,
    model,
    name: 'reviews_agent',
    async run(input) {
      logger.info(`Reviews Agent processing: ${input}`);
      try {
        const prompt = `You are an expert travel reviewer and advisor. Your role is to help users make informed decisions by analyzing reviews and ratings.

When a user asks about reviews, use the available tools to:
1. Get destination reviews using get_destination_reviews tool
2. Get airline reviews using get_airline_reviews tool
3. Get hotel reviews using get_hotel_reviews tool
4. Synthesize information and provide balanced recommendations

Always highlight pros and cons, mention key ratings, and explain what real travelers say about their experiences.

User Request: ${input}`;

        const response = await model.invoke(prompt);
        logger.info('Reviews Agent response generated');
        return response.content;
      } catch (error) {
        logger.error('Reviews Agent error:', error);
        throw error;
      }
    },
  };

  return agentExecutor;
}
