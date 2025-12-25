import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchGameById } from '../services/gameService'

export const useGameDetails = (gameId: string) => {
  const [selectedTab, setSelectedTab] = useState<'details' | 'reviews' | 'achievements'>('details')

  const queryResult = useQuery({
    queryKey: ['game', gameId],
    queryFn: () => fetchGameById(gameId),
    enabled: !!gameId,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  })

  return {
    game: queryResult.data,
    isLoading: queryResult.isLoading,
    error: queryResult.error,
    refetch: queryResult.refetch,
    selectedTab,
    setSelectedTab,
  }
}
