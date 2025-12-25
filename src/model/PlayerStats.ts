export type GameMode = 'pvp' | 'pvai' | 'pvml'

export type PlayerStats = {
  playerId: string
  gameId: string
  gameMode: GameMode | null
  gamesPlayed: number
  wins: number
  losses: number
  draws: number
  winRate: number
}
