# Development Guide

## Getting Started with Development

### Prerequisites
- Node.js 18+ and npm 8+
- VS Code (recommended) or any code editor
- Git (for version control)

## Project Structure Overview

```
travel-agent/
├── backend/                     # Express + LangChain server
│   ├── agents/                  # Specialized agent implementations
│   │   ├── plannerAgent.js      # Trip planning logic
│   │   ├── flightAgent.js       # Flight search logic
│   │   ├── hotelAgent.js        # Hotel booking logic
│   │   └── reviewsAgent.js      # Reviews aggregation logic
│   ├── supervisor/              # Master orchestration
│   │   └── supervisorAgent.js   # Request routing & synthesis
│   ├── tools/                   # Tool implementations
│   │   └── travelData.js        # Data sources & tool functions
│   ├── index.js                 # Express server entry point
│   └── logger.js                # Logging utility
│
├── frontend/                    # React + Next.js UI
│   ├── app/                     # Next.js App Router
│   │   ├── page.jsx             # Home page
│   │   ├── layout.js            # Root layout
│   │   ├── supervisor/          # Supervisor mode page
│   │   ├── manual/              # Manual mode page
│   │   └── docs/                # Documentation page
│   ├── components/              # React components
│   │   └── Header.jsx           # Navigation component
│   ├── lib/                     # Utilities
│   │   └── api.js              # API client wrapper
│   └── styles/                  # Styling
│       └── globals.scss         # Global styles
│
└── Documentation
    ├── README.md                # Main documentation
    ├── ARCHITECTURE.md          # System design
    ├── DEVELOPMENT.md           # This file
    ├── .env                     # Configuration
    └── .gitignore              # Git ignore rules
```

## Setting Up Your Development Environment

### 1. Install Dependencies

```bash
# Root directory - Backend dependencies
npm install

# Frontend directory - Frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Verify Installation

```bash
# Check Node version
node --version    # Should be 18+

# Check npm version
npm --version     # Should be 8+

# List installed packages
npm list langchain @langchain/google-genai express
```

### 3. Configure Environment

The `.env` file is already configured. To customize:

```bash
# Edit .env file
# Windows: notepad .env
# macOS: open -t .env
# Linux: nano .env

# Key variables to customize:
GOOGLE_API_KEY=your_key_here
PORT=5000              # Backend port
LOG_LEVEL=debug        # For verbose logging
NODE_ENV=development
```

## Running in Development Mode

### Terminal 1: Backend Development Server

```bash
npm run dev
```

This uses `nodemon` to auto-restart on file changes.

**Output:**
```
[timestamp] INFO Server running on: http://localhost:5000
[timestamp] INFO All agents initialized successfully
[timestamp] INFO Available agents: planner_agent, flight_agent, hotel_agent, reviews_agent
```

### Terminal 2: Frontend Development Server

```bash
npm run frontend
```

This starts Next.js dev server with fast refresh.

**Output:**
```
  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.1s
```

### Access Your App

```
http://localhost:3000          # Homepage
http://localhost:3000/supervisor  # Supervisor mode
http://localhost:3000/manual      # Manual mode
http://localhost:3000/docs        # Documentation
http://localhost:5000/health      # Backend health check
```

## Making Code Changes

### Adding a New Agent

1. Create file: `backend/agents/newAgent.js`

```javascript
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import logger from '../logger.js';

export async function initializeNewAgent() {
  const model = new ChatGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_API_KEY,
    modelName: process.env.GEMINI_MODEL,
    temperature: 0.7,
  });

  const agentExecutor = {
    model,
    name: 'new_agent',
    async run(input) {
      logger.info(`New Agent processing: ${input}`);
      try {
        const prompt = `Your agent instructions here...`;
        const response = await model.invoke(prompt);
        return response.content;
      } catch (error) {
        logger.error('New Agent error:', error);
        throw error;
      }
    },
  };

  return agentExecutor;
}
```

2. Import in `backend/index.js`:

```javascript
import { initializeNewAgent } from './agents/newAgent.js';

// In initializeAgents():
agents.new_agent = await initializeNewAgent();
```

### Adding a New Tool

1. Add function to `backend/tools/travelData.js`:

```javascript
export function myNewTool(parameters) {
  // Implementation
  return result;
}
```

2. Use in agent:

```javascript
import { myNewTool } from '../tools/travelData.js';

// In tool definition:
async _call(input) {
  const result = myNewTool(JSON.parse(input));
  return JSON.stringify(result);
}
```

### Modifying Frontend UI

1. **Update Pages**: Edit files in `frontend/app/`
2. **Create Components**: Add to `frontend/components/`
3. **Add Styles**: Create `.module.scss` files

Example: Adding a new page

```bash
# Create new page directory
mkdir frontend/app/new-page

# Create page.jsx
cat > frontend/app/new-page/page.jsx << 'EOF'
'use client';

export default function NewPage() {
  return <div>New Page Content</div>;
}
EOF
```

## Debugging

### Backend Debugging

1. **VS Code Debug Configuration** - Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Launch Backend",
      "program": "${workspaceFolder}/backend/index.js",
      "env": {
        "NODE_ENV": "development",
        "LOG_LEVEL": "debug"
      }
    }
  ]
}
```

2. **Console Logging**:
```javascript
import logger from '../logger.js';

logger.info('Message');
logger.warn('Warning');
logger.error('Error');
logger.debug('Debug info');
```

3. **API Testing** - Use curl or Postman:

```bash
# Test supervisor endpoint
curl -X POST http://localhost:5000/api/supervisor/query \
  -H "Content-Type: application/json" \
  -d '{"query":"Find flights to NYC"}'
```

### Frontend Debugging

1. **React DevTools**: Install browser extension
2. **Network Tab**: Monitor API calls
3. **Console**: Check for JavaScript errors
4. **VS Code Debug**: Use Next.js debug extension

## Testing

### Manual Testing

1. **Supervisor Mode**:
   - Test with various query types
   - Verify agent routing accuracy
   - Check response synthesis

2. **Manual Mode**:
   - Test each agent individually
   - Verify follow-up conversation
   - Test agent switching

3. **Edge Cases**:
   - Empty queries
   - Very long queries
   - Special characters
   - Invalid agents

### Testing Tools

```bash
# Test backend API
npm run test:api

# Test agents
npm run test:agents

# Test frontend (if configured)
npm run test:frontend
```

## Performance Optimization

### Backend Optimization

```javascript
// Cache responses
const cache = new Map();

function getCachedResult(key) {
  return cache.get(key);
}

function setCachedResult(key, value, ttl = 300000) {
  cache.set(key, value);
  setTimeout(() => cache.delete(key), ttl);
}
```

### Frontend Optimization

1. **Code Splitting**: Next.js does this automatically
2. **Image Optimization**: Use Next.js Image component
3. **Bundle Analysis**:

```bash
npm run build
# Then analyze with next/bundle-analyzer
```

## Common Development Tasks

### Updating Dependencies

```bash
# Check outdated packages
npm outdated

# Update packages
npm update

# Update specific package
npm install package-name@latest
```

### Viewing Logs

```bash
# Backend logs (already in terminal)
# Frontend logs in browser console

# Change log level in .env:
LOG_LEVEL=debug    # Most verbose
LOG_LEVEL=info     # Normal
LOG_LEVEL=error    # Errors only
```

### Database Simulation

To add persistent storage:

```bash
# Install MongoDB or PostgreSQL packages
npm install mongoose

# Or use filesystem for simple storage
npm install lowdb
```

## Code Style & Best Practices

### Naming Conventions

- **Functions**: camelCase (`getUserFlights`)
- **Classes**: PascalCase (`FlightSearchTool`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_QUERY_LENGTH`)
- **Files**: kebab-case for components (`user-profile.jsx`)

### File Organization

- Group related files together
- Keep components small and focused
- Separate logic from UI
- Use hooks for state management

### Error Handling

```javascript
// Good
try {
  const result = await agent.run(input);
  return result;
} catch (error) {
  logger.error('Agent error:', error);
  return { error: error.message };
}

// Avoid
const result = await agent.run(input);  // No error handling
```

### Comments & Documentation

```javascript
/**
 * Searches for flights matching criteria
 * @param {string} departure - Departure city code
 * @param {string} arrival - Arrival city code
 * @param {number} budget - Maximum price
 * @returns {Array} Matching flights
 */
function searchFlights(departure, arrival, budget) {
  // Implementation
}
```

## Collaboration Workflow

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-agent

# Make changes and commit
git add .
git commit -m "Add new travel agent"

# Push to remote
git push origin feature/new-agent

# Create pull request
```

### Branch Naming

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation
- `refactor/` - Code improvements
- `test/` - Test additions

## Troubleshooting Development Issues

### Issue: "Port already in use"

```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Issue: "Module not found"

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: "API key invalid"

```bash
# Verify .env file
cat .env | grep GOOGLE_API_KEY

# Test API key
curl https://generativelanguage.googleapis.com/v1beta/models \
  -H "x-goog-api-key: YOUR_API_KEY"
```

### Issue: "CORS error"

```javascript
// Already configured in backend/index.js
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
}));
```

## Resources & Documentation

- **LangChain Docs**: https://python.langchain.com/
- **Gemini API**: https://ai.google.dev/
- **Express**: https://expressjs.com/
- **Next.js**: https://nextjs.org/docs
- **React**: https://react.dev/

## Getting Help

1. Check existing documentation
2. Review error logs
3. Test with API client (curl/Postman)
4. Add console logs for debugging
5. Consult team or documentation

---

Happy Developing! 🚀
