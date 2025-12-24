/**
 * useChatbot Hook - Custom hook for chatbot functionality
 * Manages conversation state and API communication with streaming
 */

import { useState, useCallback, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { sendChatMessageStream, checkChatbotHealth } from '../services/chatbotService';
import type { ChatMessage, ChatHistoryMessage } from '../model/Chat';

/**
 * Generate a unique ID for messages
 * Uses timestamp + random string for uniqueness
 */
function generateMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Hook to manage chatbot conversation with streaming
 */
export const useChatbot = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [streamingContent, setStreamingContent] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Health check query
  const healthQuery = useQuery({
    queryKey: ['chatbot-health'],
    queryFn: checkChatbotHealth,
    staleTime: 30 * 1000,
    refetchInterval: 60 * 1000,
  });

  // Send a message with streaming
  const sendMessage = useCallback(
    async (question: string) => {
      if (!question.trim() || isStreaming) return;

      // Add user message to state
      const userMessage: ChatMessage = { id: generateMessageId(), role: 'user', content: question };
      setMessages((prev) => [...prev, userMessage]);

      // Build conversation history (exclude IDs for API)
      const conversationHistory: ChatHistoryMessage[] = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      // Start streaming
      setIsStreaming(true);
      setStreamingContent('');

      await sendChatMessageStream(
        {
          question,
          conversation_history: conversationHistory,
          top_k: 5,
        },
        {
          onToken: (token) => {
            setStreamingContent((prev) => prev + token);
          },
          onComplete: (fullResponse) => {
            setMessages((prev) => [
              ...prev,
              { id: generateMessageId(), role: 'assistant', content: fullResponse },
            ]);
            setStreamingContent('');
            setIsStreaming(false);
          },
          onError: () => {
            setMessages((prev) => [
              ...prev,
              { id: generateMessageId(), role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' },
            ]);
            setStreamingContent('');
            setIsStreaming(false);
          },
        }
      );
    },
    [messages, isStreaming]
  );

  // Stop streaming
  const stopStreaming = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    if (streamingContent) {
      setMessages((prev) => [
        ...prev,
        { id: generateMessageId(), role: 'assistant', content: streamingContent },
      ]);
    }
    setStreamingContent('');
    setIsStreaming(false);
  }, [streamingContent]);

  // Clear conversation
  const clearConversation = useCallback(() => {
    setMessages([]);
    setStreamingContent('');
    setIsStreaming(false);
  }, []);

  // Toggle chat window
  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    messages,
    streamingContent,
    isOpen,
    isLoading: isStreaming,
    isStreaming,
    isHealthy: healthQuery.data ?? false,
    isCheckingHealth: healthQuery.isLoading,
    sendMessage,
    stopStreaming,
    clearConversation,
    toggleChat,
    setIsOpen,
  };
};
