/**
 * Chat model types
 * Defines interfaces for chatbot communication
 */

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  question: string;
  conversation_history?: ChatMessage[];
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
