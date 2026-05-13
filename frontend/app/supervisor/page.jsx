'use client';

import React, { useState, useRef, useEffect } from 'react';
import { api } from '@/lib/api';
import styles from './page.module.scss';
import ReactMarkdown from 'react-markdown';
import ConsumptionTracker from '@/components/ConsumptionTracker';

export default function SupervisorMode() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    const userQuery = query;
    setQuery('');

    try {
      // Add user message to history
      setHistory((prev) => [...prev, { type: 'user', content: userQuery }]);

      const response = await api.supervisorQuery(userQuery);
      const data = response.data;

      // Add assistant response to history
      setHistory((prev) => [
        ...prev,
        {
          type: 'assistant',
          content: data.synthesized_response,
          analysis: data.analysis,
          agents: data.analysis?.required_agents,
        },
      ]);

      setResult(data);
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
    setResult(null);
    setError(null);
  };

  const exampleQueries = [
    'I want to plan a 5-day trip to Los Angeles with a budget of $2000. What should I do?',
    'Find me flights from New York to Miami and show me reviews of airlines',
    'Search for 4-star hotels in NYC under $200/night with WiFi and gym',
    'What are the top attractions and reviews for visiting Los Angeles?',
  ];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>🤖 Supervisor Mode</h1>
          <p>
            Ask anything about travel. Our intelligent supervisor will automatically
            route your request to the right specialists and combine their responses.
          </p>
        </div>

        {/* Consumption Tracker */}
        <ConsumptionTracker />

        <div className={styles.mainContent}>
          {/* Chat Area */}
          <div className={styles.chatArea}>
            <div className={styles.messagesContainer}>
              {history.length === 0 ? (
                <div className={styles.emptyState}>
                  <h2>Welcome to Supervisor Mode! 👋</h2>
                  <p>Start by asking a travel question or selecting one of these examples:</p>
                  <div className={styles.examples}>
                    {exampleQueries.map((example, idx) => (
                      <button
                        key={idx}
                        className={styles.exampleBtn}
                        onClick={() => {
                          setQuery(example);
                          setTimeout(() => {
                            document
                              .querySelector('form')
                              ?.dispatchEvent(
                                new Event('submit', { bubbles: true })
                              );
                          }, 0);
                        }}
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className={styles.messages}>
                  {history.map((msg, idx) => (
                    <div key={idx} className={`${styles.message} ${styles[msg.type]}`}>
                      <div className={styles.messageHeader}>
                        <span className={styles.sender}>
                          {msg.type === 'user' ? 'You' : 'Assistant'}
                        </span>
                        {msg.agents && (
                          <span className={styles.agents}>
                            Agents: {msg.agents.join(', ')}
                          </span>
                        )}
                      </div>
                      <div className={styles.messageContent}>
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className={`${styles.message} ${styles.assistant}`}>
                      <div className={styles.loading}>
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                      <p>Processing your request...</p>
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
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask about flights, hotels, trip planning, reviews, or anything travel-related..."
                  disabled={loading}
                  rows="3"
                  className={styles.textarea}
                />
                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className={styles.submitBtn}
                >
                  {loading ? 'Processing...' : 'Send'}
                </button>
              </div>

              <div className={styles.footer}>
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    className={styles.clearBtn}
                  >
                    Clear History
                  </button>
                )}
                <p className={styles.info}>
                  💡 The supervisor will intelligently route your query to relevant agents
                </p>
              </div>
            </form>
          </div>

          {/* Sidebar Info */}
          {result && (
            <div className={styles.sidebar}>
              <div className={styles.card}>
                <h3>Request Analysis</h3>
                <p className={styles.label}>User Intent:</p>
                <p className={styles.value}>{result.analysis?.user_intent}</p>

                <p className={styles.label}>Agents Used:</p>
                <div className={styles.badges}>
                  {result.analysis?.required_agents.map((agent) => (
                    <span key={agent} className={styles.badge}>
                      {agent.replace('_', ' ')}
                    </span>
                  ))}
                </div>

                <p className={styles.label}>Focus Areas:</p>
                <div className={styles.badges}>
                  {result.analysis?.focus_areas.map((area) => (
                    <span key={area} className={`${styles.badge} ${styles.secondary}`}>
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.card}>
                <h3>How It Works</h3>
                <ol className={styles.steps}>
                  <li>You submit a travel question</li>
                  <li>Supervisor analyzes your request</li>
                  <li>Routes to relevant specialized agents</li>
                  <li>Agents search and gather information</li>
                  <li>Responses are synthesized into one answer</li>
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
