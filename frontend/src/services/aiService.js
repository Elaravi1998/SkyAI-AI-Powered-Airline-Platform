import { fetchAPI } from './api';

export const aiService = {
  chat: async (message, conversationId = 'session-1') => {
    return await fetchAPI('/ai/chat/', {
      method: 'POST',
      body: JSON.stringify({ message, conversation_id: conversationId }),
    });
  },

  getRecommendation: async (origin, destination, preference = 'best_overall') => {
    return await fetchAPI('/ai/recommend/', {
      method: 'POST',
      body: JSON.stringify({ origin, destination, preference }),
    });
  },

  getFlightAlert: async (flightNumber) => {
    return await fetchAPI('/ai/flight-alert/', {
      method: 'POST',
      body: JSON.stringify({ flight_number: flightNumber }),
    });
  },

  getTools: async () => {
    return await fetchAPI('/ai/tools/');
  }
};

export default aiService;
