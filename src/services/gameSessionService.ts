import api from './api'
import type { GameSession, CreateSessionRequest, TicTacToeMove, TicTacToeState, MoveResponse } from '../model/GameSession'

export const createSession = async (request: CreateSessionRequest): Promise<GameSession> => {
  const response = await api.post('/api/sessions', request)
  const data = response.data
  // Backend might return sessionId instead of id - normalize it
  return {
    ...data,
    id: data.id || data.sessionId,
  } as GameSession
}

export const getSession = async (sessionId: string): Promise<GameSession> => {
  const response = await api.get(`/api/sessions/${sessionId}`)
  const data = response.data
  // Backend might return sessionId instead of id - normalize it
  return {
    ...data,
    id: data.id || data.sessionId,
  } as GameSession
}

export const getGameState = async (sessionId: string): Promise<TicTacToeState> => {
  const response = await api.get<TicTacToeState>(`/api/sessions/${sessionId}/state`)
  return response.data
}

export const getActiveSession = async (userId: string): Promise<GameSession | null> => {
  const response = await api.get(`/api/sessions/users/${userId}/active`)
  // API returns empty body if no active session
  if (!response.data) {
    return null
  }
  const data = response.data
  // Backend might return sessionId instead of id - normalize it
  return {
    ...data,
    id: data.id || data.sessionId,
  } as GameSession
}

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const makeMove = async (sessionId: string, playerId: string, move: TicTacToeMove): Promise<MoveResponse> => {
  const maxRetries = 3
  const retryDelay = 500

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await api.post<MoveResponse>(`/api/sessions/${sessionId}/moves?playerId=${playerId}`, move)
      return response.data
    } catch (error) {
      if (attempt === maxRetries) {
        throw error
      }
      console.log(`Move attempt ${attempt} failed, retrying in ${retryDelay}ms...`)
      await delay(retryDelay)
    }
  }

  throw new Error('Failed to make move after retries')
}
