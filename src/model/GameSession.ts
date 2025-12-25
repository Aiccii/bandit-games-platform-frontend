export type GameMode = 'pvp' | 'pvai' | 'pvml'
export type PlayerSymbol = 'X' | 'O'
export type AIDifficulty = 'random' | 'beginner' | 'intermediate' | 'advanced' | 'expert' | 'adaptive'
export type SessionStatus = 'WAITING' | 'IN_PROGRESS' | 'COMPLETED'

export type PlayerInfo = {
  player_id: string
  username: string
  games_played: number
  wins: number
  losses: number
  draws: number
}

export type GameSession = {
  id: string
  lobbyId: string | null
  gameId: string
  status: SessionStatus
  externalGameId: string | null
  currentTurn: string | null
  winnerId: string | null
  createdAt: string
  endedAt?: string | null
  gameMode: GameMode
  participants: string[]
  // Frontend-only fields (not in API response, tracked locally)
  playerSymbol?: PlayerSymbol
  aiDifficulty?: AIDifficulty | null
}

export type CreateSessionRequest = {
  lobbyId?: string | null
  gameId: string
  participants: string[]
  mode: GameMode
  playerSymbol?: PlayerSymbol
  aiDifficulty?: AIDifficulty
  adaptive_difficulty?: boolean
  player1_info?: PlayerInfo
}

export type TicTacToeMove = {
  row: number
  col: number
}

export type MoveResponse = TicTacToeState

export type TicTacToeState = {
  gameId: string
  board: (string | null)[][]
  currentTurn: string | null
  gameStatus: string
  winner: string | null
  playerSymbol: string | null
  aiDifficulty: string | null
  mode: string | null
}
