export type Game = {
  id: string
  title: string
  description: string
  numberOfPlayers: number
  gameType: string
  hasAi: boolean
  aiLevels?: string[]
  frontendUrl?: string | null
}

export type CreateGameRequest = {
  title: string
  description: string
  numberOfPlayers: number
  gameType: string
  hasAi: boolean
  aiLevels?: string[]
  frontendUrl?: string
}

export type CreateAchievementRequest = {
  gameId: string
  name: string
  description: string
  criteria: string
}

export type GameAchievement = {
  id: string
  gameId: string
  name: string
  description: string
  criteria: string
}
