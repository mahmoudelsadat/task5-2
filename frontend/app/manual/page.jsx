'use client';

import React, { useState, useRef, useEffect } from 'react';
import { api } from '@/lib/api';
import styles from './page.module.scss';
import ReactMarkdown from 'react-markdown';

const AGENTS = [
  {
    id: 'planner_agent',
    name: 'Planning Agent',
    icon: '📋',
    description: 'Analyze travel needs and create detailed itineraries',
    color: '#667eea',
  },
  {
    id: 'flight_agent',
    name: 'Flight Agent',
    icon: '✈️',
    description: 'Search flights, compare prices and airlines',
    color: '#2196f3',
  },
  {
    id: 'hotel_agent',
    name: 'Hotel Agent',
    icon: '🏨',
    description: 'Search hotels, filter by budget and amenities',
    color: '#ff9800',
  },
  {
    id: 'reviews_agent',
    name: 'Reviews Agent',
    icon: '⭐',
    description: 'Get reviews of airlines, hotels, and destinations',
    color: '#4caf50',
  },
];

export default function ManualMode() {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleSelectAgent = (agentId) => {
    setSelectedAgent(agentId);
    setHistory([]);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim() || !selectedAgent) return;

    setLoading(true);
    setError(null);
    const userQuery = query;
    setQuery('');

    try {
      // Add user message to history
      setHistory((prev) => [...prev, { type: 'user', content: userQuery }]);

      const response = await api.manualQuery(selectedAgent, userQuery);
      const data = response.data;

      // Add assistant response to history
      setHistory((prev) => [
        ...prev,
        {
          type: 'assistant',
          content: data.response,
        },
      ]);
    } catch (err) {
      const errorMessage = err.response?.data?.details || err.message;
      setError(errorMessage);
      setHistory((prev) => [
        ...prev,
        { type: 'error', content: `Error: ${errorMessage}` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    setError(null);
  };

  const currentAgent = AGENTS.find((a) => a.id === selectedAgent);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>💬 Manual Mode</h1>
          <p>
            Select a specialized agent and chat directly for focused conversations
            about your specific travel needs.
          </p>
        </div>

        <div className={styles.mainContent}>
          {/* Agent Selection */}
          {!selectedAgent ? (
            <div className={styles.agentSelection}>
              <h2>Choose Your Travel Expert</h2>
              <div className={styles.agentGrid}>
                {AGENTS.map((agent) => (
                  <button
                    key={agent.id}
                    className={styles.agentCard}
                    onClick={() => handleSelectAgent(agent.id)}
                  >
                    <div className={styles.agentIcon}>{agent.icon}</div>
                    <h3>{agent.name}</h3>
                    <p>{agent.description}</p>
                    <div className={styles.selectBtn}>Select →</div>
                  </button>
                ))}
              </div>

              <div className={styles.infoBox}>
                <h3>About Manual Mode</h3>
                <ul>
                  <li>
                    <strong>Direct Control:</strong> You choose which agent to work with
                  </li>
                  <li>
                    <strong>Focused Conversations:</strong> Each agent specializes in
                    specific travel tasks
                  </li>
                  <li>
                    <strong>In-Depth Assistance:</strong> Have detailed discussions about
                    your specific needs
                  </li>
                  <li>
                    <strong>Switch Anytime:</strong> Change agents by selecting a different one
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className={styles.chatInterface}>
              {/* Agent Header */}
              <div className={styles.agentHeader}>
                <button
                  className={styles.backBtn}
                  onClick={() => {
                    setSelectedAgent(null);
                    setHistory([]);
                  }}
                >
                  ← Back to Agents
                </button>
                <div className={styles.agentInfo}>
                  <span className={styles.agentIcon}>{currentAgent.icon}</span>
                  <div>
                    <h2>{currentAgent.name}</h2>
                    <p>{currentAgent.description}</p>
                  </div>
                </div>
              </div>

              {/* Chat Area */}
              <div className={styles.chatArea}>
                <div className={styles.messagesContainer}>
                  {history.length === 0 ? (
                    <div className={styles.emptyState}>
                      <div className={styles.icon}>{currentAgent.icon}</div>
                      <h3>Start chatting with {currentAgent.name}</h3>
                      <p>Ask any questions related to {currentAgent.name.toLowerCase()}</p>
                    </div>
                  ) : (
                    <div className={styles.messages}>
                      {history.map((msg, idx) => (
                        <div key={idx} className={`${styles.message} ${styles[msg.type]}`}>
                          <div className={styles.messageBubble}>
                            <ReactMarkdown>{msg.content}</ReactMarkdown>
                          </div>
                        </div>
                      ))}
                      {loading && (
                        <div className={`${styles.message} ${styles.assistant}`}>
                          <div className={styles.messageBubble}>
                            <div className={styles.loading}>
                              <span></span>
                              <span></span>
                              <span></span>
                            </div>
                          </div>
                        </div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>
                  )}
                </div>

                {/* Input Area */}
                <form onSubmit={handleSubmit} className={styles.inputArea}>
                  {error && <div className={styles.errorMessage}>{error}</div>}

                  <div className={styles.inputGroup}>
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={`Ask ${currentAgent.name.toLowerCase()}...`}
                      disabled={loading}
                      className={styles.input}
                    />
                    <button
                      type="submit"
                      disabled={loading || !query.trim()}
                      className={styles.submitBtn}
                    >
                      {loading ? '...' : 'Send'}
                    </button>
                  </div>

                  {history.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearHistory}
                      className={styles.clearBtn}
                    >
                      Clear Chat
                    </button>
                  )}
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
