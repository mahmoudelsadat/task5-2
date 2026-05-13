# Travel Agent System - Architecture Documentation

## System Design Overview

The Travel Agent System is designed as a sophisticated multi-agent orchestration platform that combines specialized AI agents to solve complex travel planning problems.

### Core Philosophy

**Separation of Concerns**: Each agent specializes in a specific domain (flights, hotels, planning, reviews) and can be developed, tested, and improved independently.

**Intelligent Orchestration**: A supervisor agent analyzes user requests and determines the optimal combination of specialized agents to invoke.

**Dual-Mode Interface**: Users can either use automatic intelligent routing (Supervisor Mode) or manually select agents (Manual Mode) for precise control.

## Architecture Layers

### 1. **Presentation Layer** (Frontend)
- **Framework**: React 18 + Next.js 14
- **Purpose**: Provide intuitive dual-mode interface

#### Components:
- **Homepage**: Introduction and mode selection
- **Supervisor Mode**: Chat interface with request analysis sidebar
- **Manual Mode**: Agent selection grid + focused chat
- **Documentation**: System overview and API docs

#### Key Features:
- Real-time chat UI with message history
- Agent status and analysis display
- Responsive design for mobile/tablet
- Error handling and loading states
- Markdown rendering for formatted responses

### 2. **API Layer** (Express Backend)
- **Framework**: Express.js on Node.js
- **Purpose**: REST API endpoints for frontend-backend communication

#### Endpoints:
```
GET  /health                    → Backend status
GET  /api/agents               → Available agents list
POST /api/supervisor/query     → Supervisor mode orchestration
POST /api/manual/agent/:name   → Direct agent invocation
POST /api/analyze-request      → Request routing analysis
POST /api/batch-agents         → Multi-agent batch processing
```

#### Request Flow:
1. Frontend sends HTTP request
2. Express server validates input
3. Routes to appropriate handler
4. Returns JSON response with status

### 3. **Agent Orchestration Layer** (LangChain)
- **Framework**: LangChain for agent management
- **Purpose**: Coordinate agents and manage tool execution

#### Components:

**Supervisor Agent**
```
┌─────────────────────────────────────┐
│      User Request                   │
└────────────┬────────────────────────┘
             │
     ┌───────▼────────┐
     │ Analyze Request │
     │ (Intent & Scope)│
     └───────┬────────┘
             │
     ┌───────▼──────────────────┐
     │ Route to Agents          │
     │ • Plan Agent ✓           │
     │ • Flight Agent ✓         │
     │ • Hotel Agent ✓          │
     │ • Reviews Agent ✓        │
     └───────┬──────────────────┘
             │
     ┌───────▼──────────────────┐
     │ Execute Agents Parallel  │
     │ (with error handling)    │
     └───────┬──────────────────┘
             │
     ┌───────▼──────────────────┐
     │ Synthesize Responses     │
     │ (combine & summarize)    │
     └───────┬──────────────────┘
             │
     ┌───────▼────────────────────┐
     │ Return Unified Response    │
     └────────────────────────────┘
```

**Specialized Agents**
Each agent follows this pattern:
```
Request → LangChain Agent → Tools → Data Processing → Response
```

### 4. **Tool Layer** (Agent Tools)
- **Purpose**: Provide agents with capabilities to perform tasks

#### Tool Categories:

**Flight Tools**
- `search_flights`: Query flights database with filters
- `get_airline_reviews`: Retrieve airline ratings

**Hotel Tools**
- `search_hotels`: Query hotels database with filters
- `reserve_hotel`: Create hotel reservations

**Planning Tools**
- `create_travel_plan`: Generate structured plans
- `generate_itinerary`: Create day-by-day schedules

**Reviews Tools**
- `get_destination_reviews`: Query destination data
- `get_airline_reviews`: Get airline feedback
- `get_hotel_reviews`: Get hotel ratings

### 5. **Data Layer** (Simulated Databases)
- **Purpose**: Provide realistic travel data for agent queries

#### Data Sources:
- `simulatedFlights`: Flight listings (ID, airline, times, prices, ratings)
- `simulatedHotels`: Hotel listings (name, city, price, amenities, reviews)
- `simulatedReviews`: Aggregate reviews (airlines, destinations, hotels)

**For Production**: Replace with real APIs:
- Amadeus / Skyscanner (flights)
- Booking.com / Expedia (hotels)
- Google Reviews / TripAdvisor (reviews)

## Request Flow Architecture

### Supervisor Mode Flow

```
┌────────────────────────────────────────────────────────────┐
│  1. User submits request in UI                             │
│     Example: "Plan a 5-day trip to LA with $2000"          │
└─────────────┬────────────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────────────────────────────┐
│  2. Frontend sends to /api/supervisor/query                │
│     POST {query: "Plan a 5-day trip..."}                   │
└─────────────┬────────────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────────────────────────────┐
│  3. Backend Supervisor receives request                    │
│     - Validates query                                       │
│     - Starts workflow execution                            │
└─────────────┬────────────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────────────────────────────┐
│  4. Supervisor analyzes request                            │
│     - Extracts user intent                                 │
│     - Determines required agents                           │
│     - Creates analysis: {agents: [...], reasoning: "..."}  │
└─────────────┬────────────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────────────────────────────┐
│  5. Invoke agents (parallel)                               │
│     ┌─────────────────┐                                    │
│     │ Planner Agent   │ ──→ Generate 5-day itinerary      │
│     └─────────────────┘                                    │
│     ┌─────────────────┐                                    │
│     │ Flight Agent    │ ──→ Search LA flights $2000        │
│     └─────────────────┘                                    │
│     ┌─────────────────┐                                    │
│     │ Hotel Agent     │ ──→ Search LA hotels               │
│     └─────────────────┘                                    │
│     ┌─────────────────┐                                    │
│     │ Reviews Agent   │ ──→ Get LA & airline reviews       │
│     └─────────────────┘                                    │
└─────────────┬────────────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────────────────────────────┐
│  6. Collect agent responses                                │
│     {                                                       │
│       planner_agent: "Day 1: Arrive...",                  │
│       flight_agent: "Best flights: [...]",                │
│       hotel_agent: "Top hotels: [...]",                   │
│       reviews_agent: "Destination rating: 4.6"            │
│     }                                                       │
└─────────────┬────────────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────────────────────────────┐
│  7. Synthesize responses                                   │
│     - Combine all outputs logically                        │
│     - Remove redundancy                                    │
│     - Create cohesive narrative                            │
│     - Format for readability                               │
└─────────────┬────────────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────────────────────────────┐
│  8. Return unified response                                │
│     {                                                       │
│       success: true,                                       │
│       analysis: {...},                                     │
│       agent_results: {...},                                │
│       synthesized_response: "Here's your LA trip plan..."  │
│     }                                                       │
└─────────────┬────────────────────────────────────────────┘
              │
              ▼
┌────────────────────────────────────────────────────────────┐
│  9. Frontend receives response                             │
│     - Displays in chat interface                           │
│     - Shows agent analysis in sidebar                      │
│     - Renders markdown formatting                          │
└────────────────────────────────────────────────────────────┘
```

### Manual Mode Flow

```
User selects agent → Direct chat with agent → Follow-up questions → Switch agents
```

## Agent Decision Logic

### Request Analysis Algorithm

The supervisor uses keyword-based routing with LLM enhancement:

```javascript
1. Extract keywords from user query
2. Match keywords to agent specializations:
   - "flight|airline|depart|airport" → flight_agent
   - "hotel|accommodation|stay|room" → hotel_agent
   - "plan|itinerary|organize|schedule" → planner_agent
   - "review|rating|feedback|best" → reviews_agent

3. If multiple agents match or no match:
   - Use LLM to analyze request intent
   - Parse JSON response for agent selection
   - Apply confidence-based filtering

4. Return selected agents with reasoning
```

### Example Decision Tree

```
User: "Find flights from NY to LA under $300"
  ↓
Keywords: "flights", "from", "to", "under"
  ↓
Match: flight_agent
  ↓
Selected: [flight_agent]
Reasoning: "User explicitly asking for flights"
```

```
User: "I need a complete trip plan for Hawaii"
  ↓
Keywords: "trip", "plan", "Hawaii"
  ↓
Matches: planner_agent (plan), reviews_agent (Hawaii)
Could Match: flight_agent (trip), hotel_agent (trip)
  ↓
LLM Analysis: User wants overall planning + destination info
  ↓
Selected: [planner_agent, reviews_agent, flight_agent, hotel_agent]
Reasoning: "Comprehensive trip planning requires all agents"
```

## Error Handling Architecture

```
┌─────────────────────────────────┐
│ Error Occurs                    │
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│ Error Type                      │
├─────────────────────────────────┤
│ • Validation Error              │
│ • Agent Execution Error         │
│ • Tool Execution Error          │
│ • Synthesis Error               │
│ • API Error                     │
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│ Error Handling                  │
├─────────────────────────────────┤
│ • Log error with context        │
│ • Return user-friendly message  │
│ • Include error code            │
│ • Suggest alternatives          │
└────────────┬────────────────────┘
             │
             ▼
┌─────────────────────────────────┐
│ Return Error Response           │
│ {                               │
│   success: false,               │
│   error: "...",                 │
│   details: "...",               │
│   recovery: "..."               │
│ }                               │
└─────────────────────────────────┘
```

## Data Flow Diagram

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │ HTTP
       ▼
┌──────────────┐
│ Next.js App  │ (Frontend)
│ • Pages      │
│ • Components │
└──────┬───────┘
       │ Axios
       ▼
┌──────────────────────┐
│  Express API Server  │ (Backend)
│ • Routes             │
│ • Middleware         │
└──────┬───────────────┘
       │
       ├──────────┬──────────┬──────────┐
       │          │          │          │
       ▼          ▼          ▼          ▼
┌─────────┐ ┌─────────┐ ┌─────────┐ ┌────────┐
│Planner  │ │ Flight  │ │ Hotel   │ │Reviews │
│Agent    │ │ Agent   │ │ Agent   │ │Agent   │
└────┬────┘ └────┬────┘ └────┬────┘ └───┬────┘
     │           │           │          │
     └─────┬─────┴─────┬─────┴──────┬───┘
           │           │            │
      ┌────▼────┐  ┌───▼────┐  ┌────▼─────┐
      │Tools    │  │Data    │  │Logging   │
      │Execution│  │Base    │  │& Monitoring
      └─────────┘  └────────┘  └──────────┘
```

## Performance Optimization

### Parallel Agent Execution
- Agents run concurrently when possible
- Timeout management prevents hanging
- Independent error isolation

### Response Caching
- Results cached per session
- Similar queries reuse data
- TTL-based invalidation

### Intelligent Routing
- Analyze once, route decisively
- Skip unnecessary agents
- Priority-based ordering

## Security Architecture

```
┌─────────────────────────────────┐
│ Security Layers                 │
├─────────────────────────────────┤
│ 1. Input Validation             │
│    • Query length limits        │
│    • Character whitelist        │
│    • SQL injection prevention   │
├─────────────────────────────────┤
│ 2. Authentication/Authorization │
│    • Session management         │
│    • User permissions           │
│    • Rate limiting              │
├─────────────────────────────────┤
│ 3. Data Protection              │
│    • HTTPS only (production)    │
│    • No sensitive data in logs  │
│    • Secure API keys            │
├─────────────────────────────────┤
│ 4. Infrastructure               │
│    • Firewall rules             │
│    • CORS policies              │
│    • Environment isolation      │
└─────────────────────────────────┘
```

## Scalability Considerations

### Horizontal Scaling
- **Stateless design**: Each request is independent
- **Load balancing**: Multiple server instances
- **Database**: Centralized for shared state

### Vertical Scaling
- **Memory management**: Session cleanup
- **Connection pooling**: Reuse resources
- **Caching**: Reduce database hits

### Performance Monitoring
- Request latency tracking
- Agent performance metrics
- Error rate monitoring
- Resource utilization

## Future Enhancements

1. **Real-time Updates**: WebSocket for live agent status
2. **Multi-language Support**: Internationalization layer
3. **User Persistence**: Database for user preferences
4. **Advanced Analytics**: Track user patterns
5. **Custom Agents**: User-defined specialized agents
6. **Integration APIs**: Connect to real travel APIs
7. **Caching Layer**: Redis for performance
8. **Mobile App**: Native iOS/Android apps

## Technology Stack Justification

| Layer | Choice | Reason |
|-------|--------|--------|
| **Agent Framework** | LangChain | Industry standard, extensive integrations |
| **LLM** | Gemini 2.5 Flash | Fast, cost-effective, production-ready |
| **Backend** | Express | Lightweight, flexible, easy to extend |
| **Frontend** | Next.js 14 | Server-side rendering, excellent DX |
| **Language** | JavaScript | Full-stack consistency, rapid development |
| **Styling** | SCSS Modules | Component scoping, maintainability |
| **HTTP Client** | Axios | Promise-based, interceptor support |

---

**This architecture provides a robust, scalable foundation for production-grade AI agent systems.**
