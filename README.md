# Travel Agent System - Complete Setup & Running Guide

A production-grade multi-agent travel assistant built with LangChain, Gemini AI, React/Next.js, and Node.js/Express.

## 🚀 Quick Start

### Prerequisites
- **Node.js 18+** (verify with `node --version`)
- **npm 8+** (verify with `npm --version`)
- **Internet connection** (for Google Gemini API)

### One-Command Setup (Recommended)

```bash
npm run all
```

This command:
1. Installs backend dependencies
2. Installs frontend dependencies
3. Provides next steps

### Manual Setup

```bash
# 1. Install backend dependencies
npm install

# 2. Install frontend dependencies
cd frontend && npm install

# 3. Go back to root
cd ..
```

## 🏃 Running the Application

### Start Backend (Terminal 1)

```bash
npm start
```

Expected output:
```
╔══════════════════════════════════════════════════════════════════╗
║         Travel Agent System - Backend Server Started             ║
╚══════════════════════════════════════════════════════════════════╝

Server running on: http://localhost:5000
```

### Start Frontend (Terminal 2)

```bash
npm run frontend
```

Expected output:
```
> travel-agent-ui@1.0.0 dev
> next dev

  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

### Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## 📋 Configuration

### Environment Variables

The `.env` file is pre-configured with:

```
GOOGLE_API_KEY=AIzaSyD9e3IFl0YKCAg5hADVhWAixXaiYqJk_o8
GEMINI_MODEL=gemini-2.5-flash
PORT=5000
NODE_ENV=development
BACKEND_URL=http://localhost:5000
FRONTEND_URL=http://localhost:3000
LOG_LEVEL=info
```

**To change settings:**
1. Open `.env` in your editor
2. Modify the values as needed
3. Restart the backend server

## 🤖 Using the System

### Mode 1: Supervisor Mode (Recommended for Comprehensive Queries)

1. Go to "Supervisor Mode" or visit `http://localhost:3000/supervisor`
2. Type your travel query, for example:
   - "I want to plan a 5-day trip to Los Angeles with a budget of $2000"
   - "Find flights from NYC to Miami and show me reviews"
   - "Search for 4-star hotels in NYC under $200 with WiFi"
3. Submit the query
4. Watch as:
   - The supervisor analyzes your request
   - Routes to relevant agents (Planning, Flight, Hotel, Reviews)
   - Each agent gathers information
   - Responses are synthesized into one comprehensive answer

### Mode 2: Manual Mode (For Specific Tasks)

1. Go to "Manual Mode" or visit `http://localhost:3000/manual`
2. Select one of four agents:
   - **✈️ Flight Agent** - For flight searches and airline information
   - **🏨 Hotel Agent** - For hotel searches and bookings
   - **📋 Planning Agent** - For trip planning and itineraries
   - **⭐ Reviews Agent** - For reviews and ratings
3. Start chatting with your selected agent
4. Ask follow-up questions
5. Switch to a different agent anytime by clicking "Back to Agents"

## 📚 API Endpoints

### Health & Status
```
GET /health
```
Check if backend is running and list available agents.

### Supervisor Mode
```
POST /api/supervisor/query
Content-Type: application/json

{
  "query": "Your travel question here"
}
```

Response includes:
- Analysis of your request
- Agents used
- Individual agent responses
- Synthesized final response

### Manual Mode
```
POST /api/manual/agent/{agentName}
Content-Type: application/json

{
  "query": "Your question for the agent"
}
```

Available agents:
- `planner_agent`
- `flight_agent`
- `hotel_agent`
- `reviews_agent`

### Request Analysis
```
POST /api/analyze-request
Content-Type: application/json

{
  "query": "Your travel question"
}
```

Returns which agents would handle your request and why.

### Batch Processing
```
POST /api/batch-agents
Content-Type: application/json

{
  "query": "Your question",
  "agents": ["planner_agent", "flight_agent"]
}
```

## 🛠️ Development

### Development Mode with Auto-Reload

Backend:
```bash
npm run dev
```

Frontend:
```bash
npm run frontend
```

### Build Frontend for Production

```bash
npm run build
```

This creates an optimized production build in `frontend/.next/`

### View Logs

Logs are printed to console with timestamps and color coding:
- **INFO** - General information
- **ERROR** - Error messages
- **WARN** - Warning messages

To change log level, edit `.env`:
```
LOG_LEVEL=debug  # More verbose
LOG_LEVEL=error  # Less verbose
```

## 📁 Project Structure

```
travel-agent/
├── backend/
│   ├── agents/
│   │   ├── plannerAgent.js      # Trip planning agent
│   │   ├── flightAgent.js       # Flight search agent
│   │   ├── hotelAgent.js        # Hotel booking agent
│   │   └── reviewsAgent.js      # Reviews analysis agent
│   ├── supervisor/
│   │   └── supervisorAgent.js   # Orchestration agent
│   ├── tools/
│   │   └── travelData.js        # Simulated travel databases
│   ├── logger.js                # Logging utility
│   └── index.js                 # Express server entry point
│
├── frontend/
│   ├── app/
│   │   ├── page.jsx             # Homepage
│   │   ├── layout.js            # Root layout
│   │   ├── supervisor/          # Supervisor mode page
│   │   ├── manual/              # Manual mode page
│   │   └── docs/                # Documentation page
│   ├── components/
│   │   └── Header.jsx           # Navigation header
│   ├── lib/
│   │   └── api.js              # API client
│   └── styles/
│       └── globals.scss         # Global styles
│
├── .env                         # Environment configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
```

## 🔧 Troubleshooting

### Backend Won't Start

**Error: "Port 5000 already in use"**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

Then restart: `npm start`

**Error: "Cannot find module"**
```bash
rm -rf node_modules
npm install
npm start
```

### Frontend Won't Start

**Error: "ENOENT: no such file or directory"**
```bash
cd frontend
rm -rf node_modules
npm install
npm run dev
```

### API Connection Issues

**Error: "Failed to connect to backend"**
1. Verify backend is running: `http://localhost:5000/health`
2. Check BACKEND_URL in `.env`
3. Ensure CORS is enabled (it is by default)
4. Check browser console for detailed errors

### AI Model Errors

**Error: "Google API error"**
1. Verify `GOOGLE_API_KEY` is correct in `.env`
2. Check API quota at Google Cloud Console
3. Ensure Gemini API is enabled for your project

## 📊 System Performance

### Expected Response Times
- **Supervisor Mode**: 3-5 seconds (depends on number of agents)
- **Manual Mode**: 1-3 seconds per query
- **Request Analysis**: 1-2 seconds

### Scaling Considerations
- Each agent request is handled independently
- Supervisor can coordinate up to 4 agents in parallel
- Session data is kept in memory (implement database for persistence)
- Add rate limiting for production use

## 🔒 Security Notes

For production deployment:
1. **Secrets Management**: Use environment variable services
2. **API Keys**: Never commit `.env` to git
3. **CORS**: Configure for your specific domain
4. **Input Validation**: Already implemented
5. **Authentication**: Add user authentication layer
6. **Rate Limiting**: Implement to prevent abuse
7. **HTTPS**: Use SSL/TLS certificates

## 📚 Example Queries

Try these queries to test the system:

### Supervisor Mode Queries
```
"Plan a 5-day trip to Los Angeles with $2000 budget"
"Compare flights from New York to Miami and show me airline reviews"
"Find luxury hotels in NYC with reviews and check-in on June 15"
"What's the best time to visit Tokyo? Find flights and hotels"
```

### Manual Mode Examples

**Flight Agent:**
- "Find flights from JFK to LAX on June 15"
- "What are the cheapest flights under $250?"
- "Show me reviews of SkyAir airline"

**Hotel Agent:**
- "Search for 4-star hotels in Los Angeles under $150/night"
- "Find hotels in Miami with WiFi and gym"
- "Make a reservation at hotel HT002"

**Planning Agent:**
- "Create a 7-day itinerary for Paris"
- "Plan a beach vacation to Hawaii"
- "Organize a business trip to New York"

**Reviews Agent:**
- "What do people say about Los Angeles?"
- "Get reviews of major airlines"
- "Show me hotel reviews in the city"

## 🚀 Deployment

### To Production (Example: Vercel + Render)

Frontend (Vercel):
```bash
npm run build
# Push to GitHub, connect to Vercel
```

Backend (Render/Heroku):
```bash
# Push to GitHub, connect to Render
# Set environment variables in dashboard
```

## 📖 API Documentation

For detailed API documentation, see `frontend/app/docs` or visit:
```
http://localhost:3000/docs
```

## 🤝 Contributing

To extend the system:

1. **Add New Agents**: Create new file in `backend/agents/`
2. **Add New Tools**: Extend tools in `backend/tools/travelData.js`
3. **Customize UI**: Modify components in `frontend/components/`
4. **Add Features**: Update supervisor orchestration logic

## 📝 License

MIT License - See LICENSE file for details

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review logs in terminal
3. Check API responses in browser DevTools
4. Verify environment configuration

## 🎯 Key Features Summary

✅ Multi-agent architecture with LangChain
✅ Gemini 2.5 Flash AI integration
✅ Supervisor mode for automatic routing
✅ Manual mode for direct agent interaction
✅ Production-ready error handling
✅ Comprehensive logging
✅ Responsive React/Next.js UI
✅ Real-time agent coordination
✅ Session tracking
✅ Simulated travel data

---

**Happy Traveling with AI! 🌍✈️🏨**
