import api from './api'
import type { Lobby, CreateLobbyRequest, LobbyInvitation } from '../model/Lobby'

export const getLobbiesForGame = async (gameId: string, userId?: string): Promise<Lobby[]> => {
  const params = userId ? `?userId=${userId}` : ''
  const response = await api.get<Lobby[]>(`/games/${gameId}/lobbies${params}`)
  return response.data
}

export const createLobby = async (userId: string, request: CreateLobbyRequest): Promise<Lobby> => {
  const response = await api.post<Lobby>(`/users/${userId}/lobbies`, request)
  return response.data
}

export const joinLobby = async (lobbyId: string, userId: string): Promise<void> => {
  await api.post(`/lobbies/${lobbyId}/join?userId=${userId}`)
}

export const leaveLobby = async (lobbyId: string, userId: string): Promise<void> => {
  await api.post(`/lobbies/${lobbyId}/leave?userId=${userId}`)
}

export type StartGameResponse = {
  lobbyId: string
  gameId: string
  sessionId: string
  participants: string[]
  status: string
  message: string
  frontendUrl: string | null
}

export const startGame = async (lobbyId: string, userId: string): Promise<StartGameResponse> => {
  const response = await api.post<StartGameResponse>(`/api/lobbies/${lobbyId}/start?userId=${userId}`)
  return response.data
}

export const inviteToLobby = async (lobbyId: string, inviterId: string, friendId: string): Promise<void> => {
  await api.post(`/lobbies/${lobbyId}/invite?inviterId=${inviterId}`, { friendId })
}

export const getMyInvitations = async (userId: string): Promise<LobbyInvitation[]> => {
  const response = await api.get<LobbyInvitation[]>(`/users/${userId}/invitations`)
  return response.data
}

export const acceptInvitation = async (invitationId: string, userId: string): Promise<void> => {
  await api.post(`/invitations/${invitationId}/accept?userId=${userId}`)
}

export const declineInvitation = async (invitationId: string, userId: string): Promise<void> => {
  await api.post(`/invitations/${invitationId}/decline?userId=${userId}`)
}

export const deleteLobby = async (lobbyId: string, userId: string): Promise<void> => {
  await api.delete(`/api/lobbies/${lobbyId}?userId=${userId}`)
}
