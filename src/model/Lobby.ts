export type LobbyVisibility = 'PUBLIC' | 'PRIVATE' | 'AI_ONLY'

export type Lobby = {
  id: string
  gameId: string
  createdBy: string
  participants: string[]
  status: 'WAITING' | 'IN_PROGRESS' | 'FINISHED'
  visibility: LobbyVisibility
  currentPlayers: number
  maxPlayers: number
  minPlayers: number
  createdAt: string
}

export type CreateLobbyRequest = {
  gameId: string
  visibility?: LobbyVisibility
}

export type LobbyInvitation = {
  invitationId: string
  lobbyId: string
  inviterId: string
  inviteeId: string
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED'
  gameName?: string
  inviterName?: string
  createdAt?: string
  expiresAt?: string
}
