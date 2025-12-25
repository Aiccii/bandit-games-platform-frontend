export type Achievement = {
  id: string
  gameId: string
  name: string
  description: string
  criteria: string
  unlockedAt?: string
}

export type UserAchievementsResponse = {
  unlockedAchievements: Achievement[]
  lockedAchievements: Achievement[]
  progressPercentage: number
}

// Legacy type for backwards compatibility
export type UserAchievement = {
  id: string
  gameAchievementId: string
  name: string
  description: string
  criteria: string
  unlockedAt: string | null
}
