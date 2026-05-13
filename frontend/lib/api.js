import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  // Health check
  async getHealth() {
    return apiClient.get('/health');
  },

  // Get available agents
  async getAgents() {
    return apiClient.get('/api/agents');
  },

  // Supervisor mode - automatic routing
  async supervisorQuery(query) {
    return apiClient.post('/api/supervisor/query', { query });
  },

  // Manual mode - specific agent
  async manualQuery(agentName, query) {
    return apiClient.post(`/api/manual/agent/${agentName}`, { query });
  },

  // Analyze request (get routing suggestions)
  async analyzeRequest(query) {
    return apiClient.post('/api/analyze-request', { query });
  },

  // Batch agents
  async batchAgents(query, agents) {
    return apiClient.post('/api/batch-agents', { query, agents });
  },

  // Get consumption metrics
  async getConsumptionMetrics() {
    return apiClient.get('/api/consumption/metrics');
  },

  // Get consumption summary
  async getConsumptionSummary() {
    return apiClient.get('/api/consumption/summary');
  },

  // Reset consumption metrics
  async resetConsumption() {
    return apiClient.post('/api/consumption/reset', {}, {
      headers: { 'x-admin-key': 'admin' }
    });
  },
};

export default apiClient;

