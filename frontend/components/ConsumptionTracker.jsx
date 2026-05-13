'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import styles from './ConsumptionTracker.module.scss';

/**
 * Real-time consumption tracker component
 * Shows tokens, requests, and efficiency metrics
 */
export default function ConsumptionTracker() {
  const [consumption, setConsumption] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Fetch consumption metrics
  const fetchMetrics = async () => {
    try {
      const response = await api.getConsumptionSummary();
      setConsumption(response.data);
    } catch (error) {
      console.error('Failed to fetch consumption metrics:', error);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchMetrics();
  }, []);

  // Auto-refresh every 5 seconds
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      fetchMetrics();
    }, 5000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  // Handle reset
  const handleReset = async () => {
    if (!confirm('Are you sure? This will reset all consumption metrics.')) return;

    try {
      await api.resetConsumption();
      await fetchMetrics();
    } catch (error) {
      console.error('Failed to reset metrics:', error);
    }
  };

  if (!consumption) {
    return (
      <div className={styles.tracker}>
        <div className={styles.loading}>Loading metrics...</div>
      </div>
    );
  }

  const getEfficiencyColor = () => {
    const rate = parseFloat(consumption.efficiency?.cache_hit_rate || 0);
    if (rate >= 50) return '#4CAF50'; // green
    if (rate >= 20) return '#FFC107'; // yellow
    return '#FF9800'; // orange
  };

  return (
    <div className={styles.tracker}>
      <div className={styles.header} onClick={() => setExpanded(!expanded)}>
        <div className={styles.toggle}>
          <span className={styles.icon}>📊</span>
          <span className={styles.title}>Consumption Tracker</span>
        </div>
        <span className={styles.chevron}>{expanded ? '▼' : '▶'}</span>
      </div>

      {expanded && (
        <div className={styles.content}>
          {/* Summary Stats */}
          <div className={styles.stats}>
            <div className={styles.stat}>
              <div className={styles.label}>Total Requests</div>
              <div className={styles.value}>{consumption.requests}</div>
            </div>

            <div className={styles.stat}>
              <div className={styles.label}>Tokens Used</div>
              <div className={styles.value}>{consumption.tokens.toLocaleString()}</div>
            </div>

            <div className={styles.stat}>
              <div className={styles.label}>LLM Calls</div>
              <div className={styles.value}>{consumption.llm_calls}</div>
            </div>

            <div className={styles.stat}>
              <div className={styles.label}>Cache Hits</div>
              <div className={styles.value}>{consumption.cache_hits}</div>
            </div>

            <div className={styles.stat}>
              <div className={styles.label}>Cache Size</div>
              <div className={styles.value}>{consumption.cache_size}</div>
            </div>

            <div className={styles.stat}>
              <div className={styles.label}>Avg Tokens/Call</div>
              <div className={styles.value}>
                {parseFloat(consumption.efficiency?.avg_tokens_per_call || 0).toFixed(2)}
              </div>
            </div>
          </div>

          {/* Efficiency Metrics */}
          <div className={styles.efficiency}>
            <div className={styles.efficiencyLabel}>Cache Efficiency</div>
            <div className={styles.efficiencyBar}>
              <div
                className={styles.efficiencyFill}
                style={{
                  width: consumption.efficiency?.cache_hit_rate,
                  backgroundColor: getEfficiencyColor(),
                }}
              />
            </div>
            <div className={styles.efficiencyText}>
              {consumption.efficiency?.cache_hit_rate} hit rate
            </div>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <button
              className={styles.buttonRefresh}
              onClick={fetchMetrics}
              title="Refresh metrics now"
            >
              🔄 Refresh
            </button>

            <button
              className={`${styles.buttonToggle} ${autoRefresh ? styles.active : ''}`}
              onClick={() => setAutoRefresh(!autoRefresh)}
              title={autoRefresh ? 'Stop auto-refresh' : 'Start auto-refresh'}
            >
              {autoRefresh ? '⏸' : '▶'} Auto-refresh
            </button>

            <button
              className={styles.buttonReset}
              onClick={handleReset}
              title="Reset all metrics"
            >
              🔄 Reset
            </button>
          </div>

          {/* Tips */}
          <div className={styles.tips}>
            <div className={styles.tipsTitle}>💡 Optimization Tips:</div>
            <ul>
              <li>
                <strong>Cache Efficiency:</strong> Higher % = better reuse of previous queries
              </li>
              <li>
                <strong>Avg Tokens/Call:</strong> Lower is better for cost optimization
              </li>
              <li>
                <strong>Auto-refresh:</strong> Monitor metrics in real-time during testing
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
