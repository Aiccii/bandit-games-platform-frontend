import api from './api'
import type { PlayerStats, GameMode } from '../model/PlayerStats'

export const getPlayerStats = async (
  playerId: string,
  gameId: string,
  gameMode?: GameMode
): Promise<PlayerStats> => {
  const params = gameMode ? `?gameMode=${gameMode}` : ''
  const response = await api.get<PlayerStats>(
    `/api/stats/players/${playerId}/games/${gameId}${params}`
  )
  return response.data
}
