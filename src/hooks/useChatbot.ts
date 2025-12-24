/**
 * useChatbot Hook - Custom hook for chatbot functionality
 * Manages conversation state and API communication
 */

import { useState, useCallback } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { sendChatMessage, checkChatbotHealth } from '../services/chatbotService';
import type { ChatMessage } from '../model/Chat';

/**
 * Hook to manage chatbot conversation
 */
export const useChatbot = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Health check query
  const healthQuery = useQuery({
    queryKey: ['chatbot-health'],
    queryFn: checkChatbotHealth,
    staleTime: 30 * 1000, // Check every 30 seconds
    refetchInterval: 60 * 1000, // Auto-refetch every minute
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: sendChatMessage,
    onSuccess: (data) => {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.answer },
      ]);
    },
    onError: () => {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' },
      ]);
    },
  });

  // Send a message
  const sendMessage = useCallback(
    async (question: string) => {
      if (!question.trim()) return;

      // Add user message to state
      const userMessage: ChatMessage = { role: 'user', content: question };
      setMessages((prev) => [...prev, userMessage]);

      // Build conversation history (exclude current message)
      const conversationHistory = messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      }));

      // Send to API
      await sendMessageMutation.mutateAsync({
        question,
        conversation_history: conversationHistory,
        top_k: 5,
      });
    },
    [messages, sendMessageMutation]
  );

  // Clear conversation
  const clearConversation = useCallback(() => {
    setMessages([]);
  }, []);

  // Toggle chat window
  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    messages,
    isOpen,
    isLoading: sendMessageMutation.isPending,
    isHealthy: healthQuery.data ?? false,
    isCheckingHealth: healthQuery.isLoading,
    sendMessage,
    clearConversation,
    toggleChat,
    setIsOpen,
  };
};
