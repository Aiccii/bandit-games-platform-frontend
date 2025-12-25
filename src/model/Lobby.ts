export type Lobby = {
  id: string
  gameId: string
  createdBy: string
  participants: string[]
  status: 'WAITING' | 'IN_PROGRESS' | 'FINISHED'
  currentPlayers: number
  maxPlayers: number
  minPlayers: number
  createdAt: string
}

export type CreateLobbyRequest = {
  gameId: string
}

export type LobbyInvitation = {
  id: string
  lobbyId: string
  inviterId: string
  inviteeId: string
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED'
}
