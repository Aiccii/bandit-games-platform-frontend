import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getLobbiesForGame,
  createLobby,
  joinLobby,
  leaveLobby,
  startGame,
  deleteLobby,
} from '../services/lobbyService'
import type { CreateLobbyRequest } from '../model/Lobby'

export const useLobby = (gameId: string, userId?: string) => {
  const queryClient = useQueryClient()

  const lobbiesQuery = useQuery({
    queryKey: ['lobbies', gameId, userId],
    queryFn: () => getLobbiesForGame(gameId, userId),
    enabled: !!gameId,
    refetchInterval: 3000,
  })

  const createLobbyMutation = useMutation({
    mutationFn: ({ userId, request }: { userId: string; request: CreateLobbyRequest }) =>
      createLobby(userId, request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lobbies', gameId] })
    },
  })

  const joinLobbyMutation = useMutation({
    mutationFn: ({ lobbyId, userId }: { lobbyId: string; userId: string }) =>
      joinLobby(lobbyId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lobbies', gameId] })
    },
  })

  const leaveLobbyMutation = useMutation({
    mutationFn: ({ lobbyId, userId }: { lobbyId: string; userId: string }) =>
      leaveLobby(lobbyId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lobbies', gameId] })
    },
  })

  const startGameMutation = useMutation({
    mutationFn: ({ lobbyId, userId }: { lobbyId: string; userId: string }) =>
      startGame(lobbyId, userId),
  })

  const deleteLobbyMutation = useMutation({
    mutationFn: ({ lobbyId, userId }: { lobbyId: string; userId: string }) =>
      deleteLobby(lobbyId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lobbies', gameId] })
    },
  })

  return {
    lobbies: lobbiesQuery.data || [],
    isLoading: lobbiesQuery.isLoading,
    error: lobbiesQuery.error,
    createLobby: createLobbyMutation.mutateAsync,
    joinLobby: joinLobbyMutation.mutateAsync,
    leaveLobby: leaveLobbyMutation.mutateAsync,
    startGame: startGameMutation.mutateAsync,
    deleteLobby: deleteLobbyMutation.mutateAsync,
    isCreating: createLobbyMutation.isPending,
    isJoining: joinLobbyMutation.isPending,
    isLeaving: leaveLobbyMutation.isPending,
    isDeleting: deleteLobbyMutation.isPending,
  }
}
