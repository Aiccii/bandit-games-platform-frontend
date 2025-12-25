import { useQuery } from '@tanstack/react-query'
import { getUserAchievementsForGame } from '../services/achievementService'

export const useUserAchievements = (userId: string, gameId: string) => {
  const query = useQuery({
    queryKey: ['userAchievements', userId, gameId],
    queryFn: () => getUserAchievementsForGame(userId, gameId),
    enabled: !!userId && !!gameId,
  })

  return {
    unlockedAchievements: query.data?.unlockedAchievements || [],
    lockedAchievements: query.data?.lockedAchievements || [],
    progressPercentage: query.data?.progressPercentage || 0,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}
