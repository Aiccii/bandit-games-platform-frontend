import { useQuery } from '@tanstack/react-query'
import { getUserAchievementsForGame } from '../services/achievementService'

export const useUserAchievements = (userId: string, gameId: string) => {
  const query = useQuery({
    queryKey: ['userAchievements', userId, gameId],
    queryFn: () => getUserAchievementsForGame(userId, gameId),
    enabled: !!userId && !!gameId,
  })

  return {
    achievements: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
  }
}
