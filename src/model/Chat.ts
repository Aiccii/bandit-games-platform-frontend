/**
 * Chat model types
 * Defines interfaces for chatbot communication
 */

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

/**
 * Message format for API requests (without ID)
 * Uses Omit utility type as recommended in React principles
 */
export type ChatHistoryMessage = Omit<ChatMessage, 'id'>;

export interface ChatRequest {
  question: string;
  conversation_history?: ChatHistoryMessage[];
  top_k?: number;
}

export interface ChatResponse {
  answer: string;
  sources?: string[];
}

export interface StreamCallbacks {
  onToken: (token: string) => void;
  onComplete: (fullResponse: string) => void;
  onError: (error: Error) => void;
}
