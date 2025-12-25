import api from './api'
import type { UserAchievement } from '../model/Achievement'

export const getUserAchievementsForGame = async (
  userId: string,
  gameId: string
): Promise<UserAchievement[]> => {
  const response = await api.get<UserAchievement[]>(
    `/users/${userId}/games/${gameId}/achievements`
  )
  return response.data
}
