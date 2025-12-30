import api from './api'
import type { Game, CreateGameRequest, CreateAchievementRequest, GameAchievement } from '../model/Game'

export async function createGame(request: CreateGameRequest): Promise<Game> {
  const { data } = await api.post<Game>('/create-game', request)
  return data
}

export async function createGameAchievement(request: CreateAchievementRequest): Promise<GameAchievement> {
  const { data } = await api.post<GameAchievement>('/create-game-achievement', request)
  return data
}
