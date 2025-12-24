/**
 * Chatbot Axios API configuration
 * Handles HTTP requests to the RAG chatbot service
 */

import axios, { AxiosInstance } from 'axios';

// Chatbot API URL - defaults to localhost:8100
const CHATBOT_BASE_URL = import.meta.env.VITE_CHATBOT_BASE_URL || 'http://localhost:8100';

/**
 * Create and configure Axios instance for chatbot
 */
const chatbotApi: AxiosInstance = axios.create({
  baseURL: CHATBOT_BASE_URL,
  timeout: 30000, // Longer timeout for AI responses
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Response interceptor
 * Handle common errors
 */
chatbotApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 500:
          console.error('Chatbot server error');
          break;
        case 503:
          console.error('Chatbot service unavailable');
          break;
        default:
          console.error('Chatbot API error:', error.response.data);
      }
    } else if (error.request) {
      console.error('No response from chatbot server');
    } else {
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

export default chatbotApi;
