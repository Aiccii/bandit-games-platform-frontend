import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createGame, createGameAchievement } from '../services/adminService'
import type { CreateGameRequest, CreateAchievementRequest } from '../model/Game'

export function useAdmin() {
  const queryClient = useQueryClient()

  const createGameMutation = useMutation({
    mutationFn: (request: CreateGameRequest) => createGame(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['games'] })
    },
  })

  const createAchievementMutation = useMutation({
    mutationFn: (request: CreateAchievementRequest) => createGameAchievement(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['achievements'] })
    },
  })

  return {
    createGame: createGameMutation.mutate,
    isCreatingGame: createGameMutation.isPending,
    createGameError: createGameMutation.error,
    createGameSuccess: createGameMutation.isSuccess,
    resetCreateGame: createGameMutation.reset,

    createAchievement: createAchievementMutation.mutate,
    isCreatingAchievement: createAchievementMutation.isPending,
    createAchievementError: createAchievementMutation.error,
    createAchievementSuccess: createAchievementMutation.isSuccess,
    resetCreateAchievement: createAchievementMutation.reset,
  }
}
