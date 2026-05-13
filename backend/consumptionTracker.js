import logger from './logger.js';

/**
 * Consumption Tracker - Monitors API requests and token usage
 * Helps reduce resource consumption by tracking metrics
 */
class ConsumptionTracker {
  constructor() {
    this.metrics = {
      total_requests: 0,
      total_tokens: 0,
      llm_calls: 0,
      cache_hits: 0,
      agents_invoked: {},
      request_history: [],
    };
    this.queryCache = new Map();
    this.CACHE_TTL = 3600000; // 1 hour
    this.MAX_CACHE_SIZE = 100;
  }

  /**
   * Record an API request
   */
  recordRequest(endpoint, method) {
    this.metrics.total_requests++;
    this.metrics.request_history.push({
      endpoint,
      method,
      timestamp: new Date().toISOString(),
    });

    // Keep history manageable (last 100 requests)
    if (this.metrics.request_history.length > 100) {
      this.metrics.request_history.shift();
    }
  }

  /**
   * Record LLM API call with estimated tokens
   */
  recordLLMCall(agentName, inputLength, outputLength) {
    this.metrics.llm_calls++;

    // Estimate tokens (rough: 4 chars ≈ 1 token)
    const estimatedTokens = Math.ceil((inputLength + outputLength) / 4);
    this.metrics.total_tokens += estimatedTokens;

    // Track agents invoked
    if (!this.metrics.agents_invoked[agentName]) {
      this.metrics.agents_invoked[agentName] = {
        calls: 0,
        tokens: 0,
      };
    }
    this.metrics.agents_invoked[agentName].calls++;
    this.metrics.agents_invoked[agentName].tokens += estimatedTokens;

    logger.debug(`LLM Call: ${agentName} - ~${estimatedTokens} tokens`);
  }

  /**
   * Try to get cached response for a query
   */
  getFromCache(queryHash) {
    const cached = this.queryCache.get(queryHash);

    if (cached && Date.now() - cached.timestamp < this.CACHE_TTL) {
      this.metrics.cache_hits++;
      logger.debug(`Cache hit for query ${queryHash}`);
      return cached.response;
    }

    // Clean expired cache
    if (cached && Date.now() - cached.timestamp >= this.CACHE_TTL) {
      this.queryCache.delete(queryHash);
    }

    return null;
  }

  /**
   * Store response in cache
   */
  setInCache(queryHash, response) {
    // Limit cache size
    if (this.queryCache.size >= this.MAX_CACHE_SIZE) {
      const firstKey = this.queryCache.keys().next().value;
      this.queryCache.delete(firstKey);
    }

    this.queryCache.set(queryHash, {
      response,
      timestamp: Date.now(),
    });
  }

  /**
   * Get current metrics
   */
  getMetrics() {
    return {
      ...this.metrics,
      cache_size: this.queryCache.size,
      efficiency: {
        cache_hit_rate:
          this.metrics.llm_calls > 0
            ? ((this.metrics.cache_hits / this.metrics.llm_calls) * 100).toFixed(2) + '%'
            : '0%',
        avg_tokens_per_call:
          this.metrics.llm_calls > 0
            ? (this.metrics.total_tokens / this.metrics.llm_calls).toFixed(2)
            : 0,
      },
    };
  }

  /**
   * Reset metrics
   */
  resetMetrics() {
    logger.info('Resetting consumption metrics');
    this.metrics = {
      total_requests: 0,
      total_tokens: 0,
      llm_calls: 0,
      cache_hits: 0,
      agents_invoked: {},
      request_history: [],
    };
    this.queryCache.clear();
  }

  /**
   * Get summary statistics
   */
  getSummary() {
    const summary = this.getMetrics();
    return {
      requests: summary.total_requests,
      tokens: summary.total_tokens,
      llm_calls: summary.llm_calls,
      cache_hits: summary.cache_hits,
      cache_size: summary.cache_size,
      efficiency: summary.efficiency,
    };
  }
}

// Export singleton instance
export default new ConsumptionTracker();
