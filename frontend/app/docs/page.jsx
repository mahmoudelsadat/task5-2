'use client';

import styles from './page.module.scss';

export default function Docs() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>📚 Documentation</h1>

        <section className={styles.section}>
          <h2>System Overview</h2>
          <p>
            The Travel Agent System is a production-grade multi-agent AI application built with
            LangChain and Google's Gemini AI model. It features four specialized travel agents
            orchestrated by a supervisor agent, available through a dual-mode React/Next.js
            interface.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Architecture</h2>
          <div className={styles.architecture}>
            <div className={styles.card}>
              <h3>Backend</h3>
              <ul>
                <li><strong>Runtime:</strong> Node.js with Express</li>
                <li><strong>Agent Framework:</strong> LangChain</li>
                <li><strong>Language Model:</strong> Gemini 2.5 Flash</li>
                <li><strong>Language:</strong> JavaScript (ES Modules)</li>
              </ul>
            </div>
            <div className={styles.card}>
              <h3>Frontend</h3>
              <ul>
                <li><strong>Framework:</strong> React 18 + Next.js 14</li>
                <li><strong>Styling:</strong> SCSS Modules</li>
                <li><strong>HTTP Client:</strong> Axios</li>
                <li><strong>Markdown:</strong> React-Markdown</li>
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Agents</h2>

          <div className={styles.agentsDoc}>
            <div className={styles.agentDoc}>
              <h3>🤖 Supervisor Agent</h3>
              <p>
                <strong>Role:</strong> Orchestrates all other agents based on user requests
              </p>
              <p>
                <strong>Responsibilities:</strong>
              </p>
              <ul>
                <li>Analyzes user requests to understand intent</li>
                <li>Routes requests to appropriate specialized agents</li>
                <li>Manages concurrent agent execution</li>
                <li>Synthesizes multiple agent responses into cohesive output</li>
                <li>Handles workflow coordination</li>
              </ul>
            </div>

            <div className={styles.agentDoc}>
              <h3>✈️ Flight Agent</h3>
              <p>
                <strong>Specialization:</strong> Air travel planning and booking
              </p>
              <p>
                <strong>Tools:</strong>
              </p>
              <ul>
                <li><code>search_flights</code> - Search available flights with filters</li>
                <li><code>get_airline_reviews</code> - Retrieve airline ratings and reviews</li>
              </ul>
              <p>
                <strong>Use Cases:</strong> Finding flights, comparing prices, checking airlines
              </p>
            </div>

            <div className={styles.agentDoc}>
              <h3>🏨 Hotel Agent</h3>
              <p>
                <strong>Specialization:</strong> Accommodation search and booking
              </p>
              <p>
                <strong>Tools:</strong>
              </p>
              <ul>
                <li><code>search_hotels</code> - Find hotels by city with filters</li>
                <li><code>reserve_hotel</code> - Make hotel reservations</li>
              </ul>
              <p>
                <strong>Use Cases:</strong> Finding hotels, filtering by amenities and budget,
                making reservations
              </p>
            </div>

            <div className={styles.agentDoc}>
              <h3>⭐ Reviews Agent</h3>
              <p>
                <strong>Specialization:</strong> Travel reviews and ratings analysis
              </p>
              <p>
                <strong>Tools:</strong>
              </p>
              <ul>
                <li><code>get_destination_reviews</code> - Get destination ratings</li>
                <li><code>get_airline_reviews</code> - Get airline feedback</li>
                <li><code>get_hotel_reviews</code> - Get hotel ratings</li>
              </ul>
              <p>
                <strong>Use Cases:</strong> Researching destinations, checking airline quality,
                reading hotel reviews
              </p>
            </div>

            <div className={styles.agentDoc}>
              <h3>📋 Planning Agent</h3>
              <p>
                <strong>Specialization:</strong> Trip planning and itinerary creation
              </p>
              <p>
                <strong>Tools:</strong>
              </p>
              <ul>
                <li><code>create_travel_plan</code> - Generate structured travel plans</li>
                <li><code>generate_itinerary</code> - Create day-by-day itineraries</li>
              </ul>
              <p>
                <strong>Use Cases:</strong> Planning trips, creating itineraries, organizing
                travel workflows
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Modes of Operation</h2>

          <div className={styles.modes}>
            <div className={styles.modeCard}>
              <h3>🤖 Supervisor Mode</h3>
              <p>
                <strong>User Experience:</strong> Unified, AI-powered request handling
              </p>
              <ol>
                <li>User submits a travel request</li>
                <li>Supervisor analyzes the request</li>
                <li>Relevant agents are automatically invoked</li>
                <li>Agents search and gather information</li>
                <li>Responses are synthesized into one answer</li>
              </ol>
              <p>
                <strong>Best For:</strong> Comprehensive travel planning, complex multi-part
                requests
              </p>
            </div>

            <div className={styles.modeCard}>
              <h3>💬 Manual Mode</h3>
              <p>
                <strong>User Experience:</strong> Direct control with specialized agents
              </p>
              <ol>
                <li>User selects a specific agent</li>
                <li>Focused conversation begins</li>
                <li>User can ask follow-up questions</li>
                <li>Agent provides specialized assistance</li>
                <li>User can switch to different agents</li>
              </ol>
              <p>
                <strong>Best For:</strong> Specific travel tasks, detailed assistance, learning
                about options
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>API Endpoints</h2>

          <div className={styles.endpoints}>
            <div className={styles.endpoint}>
              <code>GET /health</code>
              <p>Health check - verify backend is running</p>
            </div>

            <div className={styles.endpoint}>
              <code>GET /api/agents</code>
              <p>Get list of available agents</p>
            </div>

            <div className={styles.endpoint}>
              <code>POST /api/supervisor/query</code>
              <p>Supervisor Mode - automatic agent routing and synthesis</p>
              <p>Request: <code>{'{query: string}'}</code></p>
            </div>

            <div className={styles.endpoint}>
              <code>POST /api/manual/agent/:agentName</code>
              <p>Manual Mode - direct agent interaction</p>
              <p>Request: <code>{'{query: string}'}</code></p>
            </div>

            <div className={styles.endpoint}>
              <code>POST /api/analyze-request</code>
              <p>Get routing analysis for a request</p>
              <p>Request: <code>{'{query: string}'}</code></p>
            </div>

            <div className={styles.endpoint}>
              <code>POST /api/batch-agents</code>
              <p>Invoke multiple specific agents</p>
              <p>Request: <code>{'{query: string, agents: string[]}'}</code></p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Data Sources</h2>
          <p>
            The system uses simulated travel data for demonstration purposes. In production, these
            would be connected to real APIs:
          </p>
          <ul>
            <li><strong>Flights:</strong> Simulated database with multiple airlines and routes</li>
            <li><strong>Hotels:</strong> Simulated accommodation listings</li>
            <li><strong>Reviews:</strong> Simulated user reviews and ratings</li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2>Environment Variables</h2>
          <div className={styles.code}>
            <code>
              GOOGLE_API_KEY=your_api_key<br />
              GEMINI_MODEL=gemini-2.5-flash<br />
              PORT=5000<br />
              NODE_ENV=development<br />
              BACKEND_URL=http://localhost:5000<br />
              FRONTEND_URL=http://localhost:3000<br />
              LOG_LEVEL=info<br />
            </code>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Project Structure</h2>
          <div className={styles.code}>
            <code>
              travel-agent/<br />
              ├── backend/<br />
              │   ├── agents/<br />
              │   │   ├── plannerAgent.js<br />
              │   │   ├── flightAgent.js<br />
              │   │   ├── hotelAgent.js<br />
              │   │   └── reviewsAgent.js<br />
              │   ├── supervisor/<br />
              │   │   └── supervisorAgent.js<br />
              │   ├── tools/<br />
              │   │   └── travelData.js<br />
              │   ├── logger.js<br />
              │   └── index.js<br />
              ├── frontend/<br />
              │   ├── app/<br />
              │   │   ├── page.jsx<br />
              │   │   ├── layout.js<br />
              │   │   ├── supervisor/<br />
              │   │   └── manual/<br />
              │   ├── components/<br />
              │   ├── lib/<br />
              │   └── styles/<br />
              ├── package.json<br />
              ├── .env<br />
              └── README.md<br />
            </code>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Technology Stack</h2>
          <div className={styles.tech}>
            <div className={styles.techItem}>
              <h4>AI & Agents</h4>
              <p>LangChain, Google Gemini 2.5 Flash, Multi-Agent Orchestration</p>
            </div>
            <div className={styles.techItem}>
              <h4>Backend</h4>
              <p>Node.js, Express, ES Modules, Pino Logger</p>
            </div>
            <div className={styles.techItem}>
              <h4>Frontend</h4>
              <p>React 18, Next.js 14, SCSS Modules, Axios</p>
            </div>
            <div className={styles.techItem}>
              <h4>DevOps</h4>
              <p>CORS, Environment Config, Error Handling, Logging</p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Production Considerations</h2>
          <ul>
            <li>Comprehensive error handling and logging</li>
            <li>Request validation and sanitization</li>
            <li>Timeout management for long-running operations</li>
            <li>Session tracking with UUIDs</li>
            <li>CORS configuration for security</li>
            <li>Rate limiting (recommended to implement)</li>
            <li>Database integration (recommended for real data)</li>
            <li>Authentication/Authorization (recommended)</li>
            <li>Monitoring and alerting (recommended)</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
