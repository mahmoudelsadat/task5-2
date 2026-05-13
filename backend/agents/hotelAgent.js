import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { Tool } from '@langchain/core/tools';
import { searchHotels } from '../tools/travelData.js';
import logger from '../logger.js';

// Define Hotel Search Tool
class HotelSearchTool extends Tool {
  name = 'search_hotels';
  description =
    'Search for hotels by city with filtering by budget, minimum rating, and required amenities';

  async _call(input) {
    try {
      const { city, budget, min_rating, required_amenities } = JSON.parse(input);
      const hotels = searchHotels(city, budget, min_rating, required_amenities);
      return JSON.stringify(hotels, null, 2);
    } catch (error) {
      logger.error('Error in hotel search:', error);
      return JSON.stringify({ error: 'Failed to search hotels' });
    }
  }
}

// Define Hotel Reservation Tool (simulated)
class HotelReservationTool extends Tool {
  name = 'reserve_hotel';
  description = 'Reserve a hotel room for specified dates';

  async _call(input) {
    try {
      const { hotel_id, check_in, check_out, guest_name, rooms } = JSON.parse(input);
      const nights = Math.ceil(
        (new Date(check_out) - new Date(check_in)) / (1000 * 60 * 60 * 24)
      );

      // Simulated reservation
      const reservationId = `RES-${Date.now()}`;
      const confirmation = {
        reservation_id: reservationId,
        hotel_id,
        check_in,
        check_out,
        nights,
        rooms,
        guest_name,
        status: 'confirmed',
        confirmation_time: new Date().toISOString(),
      };

      logger.info(`Hotel reservation created: ${reservationId}`);
      return JSON.stringify(confirmation, null, 2);
    } catch (error) {
      logger.error('Error in hotel reservation:', error);
      return JSON.stringify({ error: 'Failed to reserve hotel' });
    }
  }
}

export async function initializeHotelAgent() {
  const model = new ChatGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
    modelName: process.env.GEMINI_MODEL,
    temperature: 0.7,
  });

  const tools = [new HotelSearchTool(), new HotelReservationTool()];

  const agentExecutor = {
    tools,
    model,
    name: 'hotel_agent',
    async run(input) {
      logger.info(`Hotel Agent processing: ${input}`);
      try {
        const prompt = `You are an expert hotel booking assistant. Your role is to help users find and book the best hotels.

When a user asks about hotels, use the available tools to:
1. Search for hotels using search_hotels tool
2. Provide detailed recommendations based on budget, amenities, and ratings
3. Help with reservations using reserve_hotel tool

Always provide clear information about prices, amenities, guest ratings, and booking details.

User Request: ${input}`;

        const response = await model.invoke(prompt);
        logger.info('Hotel Agent response generated');
        return response.content;
      } catch (error) {
        logger.error('Hotel Agent error:', error);
        throw error;
      }
    },
  };

  return agentExecutor;
}
