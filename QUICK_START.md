# 🚀 Travel Agent System - Quick Start Guide

**Get the AI travel assistant running in 5 minutes!**

## Prerequisites Check ✅

Before starting, ensure you have:
- Node.js 18+ (`node --version`)
- npm 8+ (`npm --version`)

## 5-Minute Setup

### Step 1: Install Dependencies (2 min)

```bash
cd c:\Users\Mahmoud El Sadat\Desktop\ITI\Material\GenAI\task5-2
npm run all
```

This installs all dependencies for both backend and frontend.

### Step 2: Start Backend (Terminal 1)

```bash
npm start
```

**Expected output:**
```
╔══════════════════════════════════════════════════════════════════╗
║         Travel Agent System - Backend Server Started             ║
╚══════════════════════════════════════════════════════════════════╝

Server running on: http://localhost:5000
```

### Step 3: Start Frontend (Terminal 2)

```bash
npm run frontend
```

**Expected output:**
```
  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

### Step 4: Open in Browser

```
http://localhost:3000
```

**🎉 You're done! The system is running!**

---

## 📚 Modes

### 🤖 Supervisor Mode
- **URL**: http://localhost:3000/supervisor
- **Use Case**: Ask a complex travel question
- **Example**: "Plan a 5-day trip to LA with $2000 budget"
- **What Happens**: AI analyzes your request, routes to multiple agents, combines responses

### 💬 Manual Mode
- **URL**: http://localhost:3000/manual
- **Use Case**: Chat with specific agents
- **Agents Available**:
  - ✈️ **Flight Agent** - Find flights, compare airlines
  - 🏨 **Hotel Agent** - Search hotels, make reservations
  - 📋 **Planning Agent** - Create itineraries
  - ⭐ **Reviews Agent** - Read reviews and ratings

---

## 🧪 Try These Queries

### Supervisor Mode
```
1. "I want a 3-day trip to New York. Find flights under $300 and nice hotels."
2. "What's the best time to visit Los Angeles? Find me options."
3. "Plan a week-long trip to Miami with beach hotels and good flight deals"
```

### Flight Agent
```
"Find flights from JFK to LAX on June 15"
"Show me cheap flights under $250"
"What airlines are available to Miami?"
```

### Hotel Agent
```
"Find 5-star hotels in Paris"
"Search for budget hotels in Barcelona under $100"
"Available hotels with WiFi and gym in NYC"
```

### Planning Agent
```
"Create a 5-day itinerary for Tokyo"
"Plan a romantic weekend getaway to Europe"
"Organize a week-long beach vacation"
```

### Reviews Agent
```
"What do travelers say about Los Angeles?"
"Get reviews of major airlines"
"Show me hotel ratings in New York"
```

---

## 🏗️ Project Structure

```
travel-agent/
├── backend/
│   ├── agents/              ← Specialized AI agents
│   ├── supervisor/          ← Master orchestration
│   ├── tools/               ← Agent tools & data
│   └── index.js             ← Express server
│
├── frontend/
│   ├── app/                 ← Pages (supervisor, manual, docs)
│   ├── components/          ← React components
│   ├── lib/api.js           ← API client
│   └── styles/              ← Styling
│
└── Documentation
    ├── README.md            ← Full setup guide
    ├── ARCHITECTURE.md      ← System design
    ├── DEVELOPMENT.md       ← Dev guide
    └── QUICK_START.md       ← This file!
```

---

## 🔧 Troubleshooting

### Backend won't start?
```bash
# Kill existing process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Then try again
npm start
```

### Frontend won't start?
```bash
cd frontend
rm -rf node_modules
npm install
npm run dev
```

### API connection error?
1. Ensure backend is running: `http://localhost:5000/health`
2. Check BACKEND_URL in `.env` is `http://localhost:5000`
3. Look at browser console for detailed errors

### AI model error?
1. Verify `.env` has correct GOOGLE_API_KEY
2. Check API quota at Google Cloud Console
3. Ensure Gemini API is enabled

---

## 📊 System Architecture

```
┌─────────────────┐
│   React UI      │  (http://localhost:3000)
│ (Supervisor +   │
│  Manual Mode)   │
└────────┬────────┘
         │
         │ HTTP/JSON
         │
┌────────▼────────────────┐
│   Express API Server    │  (http://localhost:5000)
│ • Routes requests       │
│ • Manages agents        │
└────────┬────────────────┘
         │
    ┌────┼────┬─────────┬──────────┐
    │    │    │         │          │
    ▼    ▼    ▼         ▼          ▼
┌─────┐┌─────┐┌─────┐┌──────┐┌──────────┐
│Plan-││Flight│ Hotel│Reviews│Supervisor│
│ning ││Agent │Agent │Agent  │  Agent   │
└─────┘└─────┘└─────┘└──────┘└──────────┘
    │    │    │         │          │
    └────┼────┼─────────┼──────────┘
         │
    ┌────▼────────────┐
    │ Simulated Data  │
    │ • Flights       │
    │ • Hotels        │
    │ • Reviews       │
    └─────────────────┘
```

---

## 🎯 What Each Agent Does

| Agent | Role | Tools |
|-------|------|-------|
| **Supervisor** | Routes requests to agents, synthesizes responses | • `analyzeRequest` • `orchestrateAgents` |
| **Flight** | Finds and compares flights | • `search_flights` • `get_airline_reviews` |
| **Hotel** | Searches and books hotels | • `search_hotels` • `reserve_hotel` |
| **Planning** | Creates itineraries | • `create_travel_plan` • `generate_itinerary` |
| **Reviews** | Aggregates and analyzes reviews | • `get_destination_reviews` • `get_hotel_reviews` |

---

## 📱 API Endpoints (for integration)

```bash
# Health check
GET http://localhost:5000/health

# Supervisor mode
POST http://localhost:5000/api/supervisor/query
Body: {"query": "your request"}

# Manual mode
POST http://localhost:5000/api/manual/agent/flight_agent
Body: {"query": "your question"}

# List agents
GET http://localhost:5000/api/agents
```

---

## 💡 Key Features

✅ **Multi-Agent Orchestration** - Multiple AI agents working together
✅ **Intelligent Routing** - Automatically determines which agents to use
✅ **Dual Modes** - Automatic (Supervisor) or Manual control
✅ **Real-time Chat UI** - Responsive, markdown-formatted responses
✅ **Error Handling** - Graceful failures with helpful messages
✅ **Production Ready** - Logging, validation, security considerations
✅ **Full Documentation** - Code comments, architecture docs, guides

---

## 🚀 Next Steps

1. **Explore Supervisor Mode**: Try complex travel queries
2. **Test Manual Mode**: Chat with individual agents
3. **Read Documentation**:
   - `README.md` - Complete setup guide
   - `ARCHITECTURE.md` - System design details
   - `DEVELOPMENT.md` - Development guide
4. **Customize**: Modify agents, add new tools, extend UI

---

## 📞 Quick Reference

```bash
# Start everything
npm start               # Terminal 1 (backend)
npm run frontend        # Terminal 2 (frontend)

# Development mode with auto-reload
npm run dev             # Terminal 1 (backend)
npm run frontend        # Terminal 2 (frontend)

# View logs
# Backend: Check terminal running backend
# Frontend: Check browser console (F12)

# Test API
curl http://localhost:5000/health

# Stop servers
Ctrl+C in each terminal
```

---

## 📚 Documentation

- **README.md** - Comprehensive setup and running guide
- **ARCHITECTURE.md** - Deep dive into system design
- **DEVELOPMENT.md** - Guide for developers
- **In-app Docs** - http://localhost:3000/docs

---

## 🎓 Learning Path

1. **Beginner**: Just use the UI (Supervisor + Manual mode)
2. **Intermediate**: Read ARCHITECTURE.md, understand agent flow
3. **Advanced**: Read DEVELOPMENT.md, modify agents
4. **Expert**: Extend system with real APIs and database

---

## ⚡ Performance Expectations

- **First request**: 3-5 seconds (model loading + agent initialization)
- **Subsequent requests**: 1-2 seconds per agent
- **Supervisor mode**: 3-5 seconds (multiple agents + synthesis)
- **Manual mode**: 1-3 seconds (single agent)

---

## 🔐 Security Notes

⚠️ **Development Only**
- API key is visible in `.env` (OK for development)
- CORS allows localhost (OK for development)
- Session data in memory (OK for development)

✅ **For Production**
- Use environment variable services
- Restrict CORS origins
- Add database for persistence
- Implement authentication
- Use HTTPS/SSL
- Add rate limiting

---

## 🆘 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Backend won't start | Kill process on port 5000 (see Troubleshooting) |
| Frontend won't compile | `cd frontend && rm -rf node_modules && npm install` |
| API errors | Verify `.env` has correct API key |
| Slow responses | Check internet, model may be warming up |
| CORS errors | Backend already has CORS enabled |

---

## 🎉 Success Criteria

Your system is working correctly when:

1. ✅ Backend shows "Server running on: http://localhost:5000"
2. ✅ Frontend shows "Next.js" startup message
3. ✅ Can access http://localhost:3000
4. ✅ Can ask question in Supervisor Mode
5. ✅ Can select agent in Manual Mode
6. ✅ Get responses within 5 seconds

---

## 📧 Need Help?

1. Check error messages in terminal
2. Review browser console (F12 → Console)
3. Look at detailed docs:
   - `README.md` - General questions
   - `ARCHITECTURE.md` - Design questions
   - `DEVELOPMENT.md` - Development questions
4. Verify environment setup

---

**🚀 Ready to explore? Go to http://localhost:3000!**

---

*Last updated: 2024*
*Travel Agent System v1.0.0*
