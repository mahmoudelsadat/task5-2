// Simulated flight data database
export const simulatedFlights = [
  {
    id: 'FL001',
    airline: 'SkyAir',
    departure: 'JFK',
    arrival: 'LAX',
    date: '2024-06-15',
    time: '10:00',
    duration: '5h 45m',
    price: 245,
    seats: 50,
    rating: 4.5,
  },
  {
    id: 'FL002',
    airline: 'FastFlights',
    departure: 'JFK',
    arrival: 'LAX',
    date: '2024-06-15',
    time: '11:30',
    duration: '5h 30m',
    price: 280,
    seats: 30,
    rating: 4.2,
  },
  {
    id: 'FL003',
    airline: 'BudgetJet',
    departure: 'JFK',
    arrival: 'LAX',
    date: '2024-06-15',
    time: '06:00',
    duration: '6h 15m',
    price: 199,
    seats: 20,
    rating: 3.8,
  },
  {
    id: 'FL004',
    airline: 'SkyAir',
    departure: 'JFK',
    arrival: 'MIA',
    date: '2024-06-15',
    time: '14:00',
    duration: '3h 10m',
    price: 165,
    seats: 40,
    rating: 4.6,
  },
  {
    id: 'FL005',
    airline: 'LuxuryAir',
    departure: 'LAX',
    arrival: 'NYC',
    date: '2024-06-16',
    time: '19:00',
    duration: '5h 50m',
    price: 450,
    seats: 15,
    rating: 4.9,
  },
];

// Simulated hotel data database
export const simulatedHotels = [
  {
    id: 'HT001',
    name: 'Sunset Beach Resort',
    city: 'LAX',
    price: 120,
    rating: 4.5,
    reviews: 245,
    amenities: ['WiFi', 'Pool', 'Gym', 'Restaurant'],
    location: 'Near Beach',
  },
  {
    id: 'HT002',
    name: 'Downtown Premium Hotel',
    city: 'LAX',
    price: 180,
    rating: 4.8,
    reviews: 512,
    amenities: ['WiFi', 'Gym', 'Business Center', 'Bar'],
    location: 'Downtown',
  },
  {
    id: 'HT003',
    name: 'Budget Inn Express',
    city: 'LAX',
    price: 75,
    rating: 3.9,
    reviews: 189,
    amenities: ['WiFi', 'Free Breakfast'],
    location: 'Airport Area',
  },
  {
    id: 'HT004',
    name: 'Luxury Palace',
    city: 'MIA',
    price: 320,
    rating: 4.9,
    reviews: 678,
    amenities: ['WiFi', 'Pool', 'Spa', 'Gym', 'Restaurant', 'Concierge'],
    location: 'Beachfront',
  },
  {
    id: 'HT005',
    name: 'NYC Metropolis',
    city: 'NYC',
    price: 250,
    rating: 4.7,
    reviews: 834,
    amenities: ['WiFi', 'Gym', 'Restaurant', 'Rooftop Bar'],
    location: 'Times Square',
  },
];

// Simulated reviews database
export const simulatedReviews = {
  airlines: {
    SkyAir: {
      rating: 4.5,
      reviews: [
        'Great service and comfortable seats',
        'Delays but helpful staff',
        'Best airline for long flights',
      ],
    },
    FastFlights: {
      rating: 4.2,
      reviews: [
        'Quick boarding process',
        'Average food quality',
        'Decent in-flight entertainment',
      ],
    },
    BudgetJet: {
      rating: 3.8,
      reviews: [
        'Affordable but cramped',
        'No frills but reliable',
        'Good for short flights',
      ],
    },
    LuxuryAir: {
      rating: 4.9,
      reviews: [
        'Premium experience throughout',
        'Exceptional cabin crew',
        'Worth every penny',
      ],
    },
  },
  destinations: {
    LAX: {
      rating: 4.6,
      reviews: [
        'Beautiful weather year-round',
        'Great beaches and entertainment',
        'Traffic can be heavy',
      ],
    },
    MIA: {
      rating: 4.4,
      reviews: [
        'Vibrant culture and nightlife',
        'Beautiful beaches',
        'Hot and humid',
      ],
    },
    NYC: {
      rating: 4.7,
      reviews: [
        'Never sleeps, always something to do',
        'World-class attractions',
        'Very crowded',
      ],
    },
  },
};

// Search flights function
export function searchFlights(departure, arrival, date, budget, maxDuration) {
  return simulatedFlights.filter((flight) => {
    const departureMatch = flight.departure === departure;
    const arrivalMatch = flight.arrival === arrival;
    const dateMatch = flight.date === date || !date;
    const budgetMatch = !budget || flight.price <= budget;

    // Parse duration - "5h 45m" format
    let durationMinutes = 0;
    if (maxDuration && flight.duration) {
      const [hours, minutes] = flight.duration.match(/\d+/g);
      durationMinutes = parseInt(hours) * 60 + parseInt(minutes);
      const maxDurationMinutes = maxDuration * 60;
      if (durationMinutes > maxDurationMinutes) return false;
    }

    return departureMatch && arrivalMatch && dateMatch && budgetMatch;
  });
}

// Search hotels function
export function searchHotels(city, budget, minRating, requiredAmenities) {
  return simulatedHotels.filter((hotel) => {
    const cityMatch = hotel.city === city;
    const budgetMatch = !budget || hotel.price <= budget;
    const ratingMatch = !minRating || hotel.rating >= minRating;

    let amenitiesMatch = true;
    if (requiredAmenities && requiredAmenities.length > 0) {
      amenitiesMatch = requiredAmenities.every((amenity) =>
        hotel.amenities.includes(amenity)
      );
    }

    return cityMatch && budgetMatch && ratingMatch && amenitiesMatch;
  });
}

// Get destination reviews
export function getDestinationReviews(destination) {
  return simulatedReviews.destinations[destination] || { rating: 4.0, reviews: [] };
}

// Get airline reviews
export function getAirlineReviews(airline) {
  return simulatedReviews.airlines[airline] || { rating: 4.0, reviews: [] };
}
