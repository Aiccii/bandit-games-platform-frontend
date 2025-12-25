export type Game = {
  id: string
  title: string
  description: string
  numberOfPlayers: number
  gameType: string
  hasAi: boolean
  aiLevels?: string[]
}

export type CreateGameRequest = {
  title: string
  description: string
  numberOfPlayers: number
  gameType: string
  hasAi: boolean
  aiLevels?: string[]
}
