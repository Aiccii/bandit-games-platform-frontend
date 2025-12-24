/**
 * Chatbot Service - API calls related to the RAG chatbot
 * Handles all chatbot-related HTTP requests
 */

import chatbotApi from './chatbotApi';
import type { ChatRequest, ChatResponse, StreamCallbacks } from '../model/Chat';

const CHATBOT_BASE_URL = import.meta.env.VITE_CHATBOT_BASE_URL || 'http://localhost:8100';

/**
 * Send a message to the chatbot
 * Endpoint: POST /chat
 */
export const sendChatMessage = async (request: ChatRequest): Promise<ChatResponse> => {
  const response = await chatbotApi.post<ChatResponse>('/chat', request);
  return response.data;
};

/**
 * Send a message to the chatbot with streaming response
 * Endpoint: POST /chat/stream (Server-Sent Events)
 */
export const sendChatMessageStream = async (
  request: ChatRequest,
  callbacks: StreamCallbacks
): Promise<void> => {
  try {
    const response = await fetch(`${CHATBOT_BASE_URL}/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error('No response body');
    }

    const decoder = new TextDecoder();
    let fullResponse = '';

    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        callbacks.onComplete(fullResponse);
        break;
      }

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);

          if (data === '[DONE]') {
            callbacks.onComplete(fullResponse);
            return;
          }

          try {
            const parsed = JSON.parse(data);
            const token = parsed.token || parsed.content || parsed.text || data;
            fullResponse += token;
            callbacks.onToken(token);
          } catch {
            // If not JSON, treat as raw token
            if (data.trim()) {
              fullResponse += data;
              callbacks.onToken(data);
            }
          }
        }
      }
    }
  } catch (error) {
    callbacks.onError(error instanceof Error ? error : new Error('Stream failed'));
  }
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
