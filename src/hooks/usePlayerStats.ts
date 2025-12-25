import { useQuery } from '@tanstack/react-query'
import { getPlayerStats } from '../services/playerStatsService'
import type { GameMode } from '../model/PlayerStats'

export const usePlayerStats = (playerId: string, gameId: string, gameMode?: GameMode) => {
  const query = useQuery({
    queryKey: ['playerStats', playerId, gameId, gameMode],
    queryFn: () => getPlayerStats(playerId, gameId, gameMode),
    enabled: !!playerId && !!gameId,
  })

  return {
    stats: query.data,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
