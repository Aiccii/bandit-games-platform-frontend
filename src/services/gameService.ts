import api from './api'
import type { Game, CreateGameRequest } from '../model/Game'

export const fetchAllGames = async (): Promise<Game[]> => {
  const response = await api.get<Game[]>('/all-games')
  return response.data
}

export const fetchGameById = async (id: string): Promise<Game> => {
  const response = await api.get<Game>(`/games/${id}`)
  return response.data
}

export const createGame = async (game: CreateGameRequest): Promise<Game> => {
  const response = await api.post<Game>('/create-game', game)
  return response.data
}
