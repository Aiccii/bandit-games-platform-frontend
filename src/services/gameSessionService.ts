import api from './api'
import type { GameSession, CreateSessionRequest, TicTacToeMove, TicTacToeState, MoveResponse } from '../model/GameSession'

export const createSession = async (request: CreateSessionRequest): Promise<GameSession> => {
  const response = await api.post<GameSession>('/api/sessions', request)
  return response.data
}

export const getSession = async (sessionId: string): Promise<GameSession> => {
  const response = await api.get<GameSession>(`/api/sessions/${sessionId}`)
  return response.data
}

export const getGameState = async (sessionId: string): Promise<TicTacToeState> => {
  const response = await api.get<TicTacToeState>(`/api/sessions/${sessionId}/state`)
  return response.data
}

export const makeMove = async (sessionId: string, playerId: string, move: TicTacToeMove): Promise<MoveResponse> => {
  const response = await api.post<MoveResponse>(`/api/sessions/${sessionId}/moves?playerId=${playerId}`, move)
  return response.data
}
