/**
 * Chatbot Service - API calls related to the RAG chatbot
 * Handles all chatbot-related HTTP requests
 */

import chatbotApi from './chatbotApi';
import type { ChatRequest, ChatResponse } from '../model/Chat';

/**
 * Send a message to the chatbot
 * Endpoint: POST /chat
 */
export const sendChatMessage = async (request: ChatRequest): Promise<ChatResponse> => {
  const response = await chatbotApi.post<ChatResponse>('/chat', request);
  return response.data;
};

/**
 * Check chatbot health status
 * Endpoint: GET /health
 */
export const checkChatbotHealth = async (): Promise<boolean> => {
  try {
    await chatbotApi.get('/health');
    return true;
  } catch {
    return false;
  }
};

/**
 * Get chatbot API info
 * Endpoint: GET /
 */
export const getChatbotInfo = async (): Promise<unknown> => {
  const response = await chatbotApi.get('/');
  return response.data;
};
