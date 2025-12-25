import api from './api'
import type { UserAchievementsResponse } from '../model/Achievement'

export const getUserAchievementsForGame = async (
  userId: string,
  gameId: string
): Promise<UserAchievementsResponse> => {
  const response = await api.get<UserAchievementsResponse>(
    `/users/${userId}/games/${gameId}/achievements`
  )
  return response.data
}

export const unlockAchievement = async (
  userId: string,
  achievementId: string
): Promise<{ achievementId: string; userId: string; unlockedAt: string; alreadyUnlocked: boolean }> => {
  const response = await api.post(`/users/${userId}/achievements/${achievementId}/unlock`)
  return response.data
}
