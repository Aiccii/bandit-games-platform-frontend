/**
 * useGameDetails Hook - Example custom hook following project standards
 * Demonstrates: useState + useQuery pattern
 */

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchGameById } from '../services/gameService';

/**
 * Custom hook to fetch and manage game details
 * Combines server data (useQuery) with local state (useState)
 */
export const useGameDetails = (gameId: number) => {
  // Local state for UI management
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'details' | 'reviews' | 'achievements'>('details');

  // Server data fetching with React Query
  const queryResult = useQuery({
    queryKey: ['game', gameId],
    queryFn: () => fetchGameById(gameId),
    enabled: !!gameId, // Only fetch if gameId is provided
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });

  // Helper functions
  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const switchTab = (tab: 'details' | 'reviews' | 'achievements') => {
    setSelectedTab(tab);
  };

  // Return everything: query data + local state + helpers
  return {
    // Query results
    game: queryResult.data,
    isLoading: queryResult.isLoading,
    error: queryResult.error,
    refetch: queryResult.refetch,
    
    // Local state
    isExpanded,
    selectedTab,
    
    // State setters
    setIsExpanded,
    setSelectedTab,
    
    // Helper functions
    toggleExpanded,
    switchTab,
  };
};
