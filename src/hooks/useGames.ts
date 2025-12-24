/**
 * useGames Hook - Custom hook for fetching games with React Query
 * Provides caching, background updates, and loading states
 */

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchAllGames } from '../services/gameService';

/**
 * Hook to fetch all games
 * Uses React Query for caching and automatic refetching
 * Uses useState for local filter state
 */
export const useGames = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterCategory, setFilterCategory] = useState<string>('');

  const queryResult = useQuery({
    queryKey: ['games'],
    queryFn: fetchAllGames,
    staleTime: 5 * 60 * 1000, // Data stays fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Cache for 10 minutes (replaces cacheTime)
    retry: 2, // Retry failed requests twice
  });

  // Filter games based on local state
  const filteredGames = queryResult.data?.filter((game) => {
    const matchesSearch = searchTerm
      ? game.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        game.description.toLowerCase().includes(searchTerm.toLowerCase())
      : true;
    
    const matchesCategory = filterCategory
      ? game.category === filterCategory
      : true;

    return matchesSearch && matchesCategory;
  });

  return {
    ...queryResult,
    data: filteredGames || queryResult.data,
    searchTerm,
    setSearchTerm,
    filterCategory,
    setFilterCategory,
  };
};

/**
 * Hook to fetch games with custom options
 */
export const useGamesWithOptions = (options?: {
  enabled?: boolean;
  refetchInterval?: number;
}) => {
  return useQuery({
    queryKey: ['games'],
    queryFn: fetchAllGames,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 2,
    ...options,
  });
};
