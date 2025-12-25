import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createSession, getSession, getGameState, makeMove } from '../services/gameSessionService'
import type { TicTacToeMove, CreateSessionRequest } from '../model/GameSession'

export const useGameSession = (sessionId: string) => {
  const queryClient = useQueryClient()

  const sessionQuery = useQuery({
    queryKey: ['session', sessionId],
    queryFn: () => getSession(sessionId),
    enabled: !!sessionId,
    refetchInterval: (query) => {
      const data = query.state.data
      // Keep polling while waiting for players OR waiting for externalGameId to be set
      if (data?.status === 'WAITING' || !data?.externalGameId) return 1000
      return false
    },
  })

  const isAiGame = sessionQuery.data?.gameMode === 'pvai' || sessionQuery.data?.gameMode === 'pvml'
  const hasExternalGame = !!sessionQuery.data?.externalGameId
  // Can fetch state when: session has externalGameId AND (is IN_PROGRESS OR is AI game)
  const canFetchState = hasExternalGame && (sessionQuery.data?.status === 'IN_PROGRESS' || (isAiGame && sessionQuery.data?.status === 'WAITING'))

  const stateQuery = useQuery({
    queryKey: ['gameState', sessionId],
    queryFn: () => getGameState(sessionId),
    // Enable when session is IN_PROGRESS, or for AI games that are WAITING (no need to wait for players)
    enabled: !!sessionId && canFetchState,
    refetchInterval: (query) => {
      const data = query.state.data
      if (!data || data.gameStatus !== 'ongoing') return false
      if (!sessionId || !canFetchState) return false
      return 4000 // Poll every 4 seconds
    },
  })

  const createSessionMutation = useMutation({
    mutationFn: (request: CreateSessionRequest) => createSession(request),
    onSuccess: (session) => {
      queryClient.setQueryData(['session', session.id], session)
    },
  })

  const moveMutation = useMutation({
    mutationFn: ({ playerId, move }: { playerId: string; move: TicTacToeMove }) =>
      makeMove(sessionId, playerId, move),
    onSuccess: () => {
      console.log('Move successful, refetching game state...')
      // Don't set query data from move response - it may not contain full game state
      // Instead, refetch to get the latest state including AI's move
      const refetch = () => {
        queryClient.refetchQueries({ queryKey: ['gameState', sessionId] })
      }
      // Refetch immediately and then poll for AI's response
      refetch()
      setTimeout(refetch, 500)
      setTimeout(refetch, 1500)
      setTimeout(refetch, 3000)
    },
  })

  return {
    session: sessionQuery.data,
    gameState: stateQuery.data,
    isLoading: sessionQuery.isLoading,
    isLoadingState: stateQuery.isLoading,
    error: sessionQuery.error || stateQuery.error,
    createSession: createSessionMutation.mutateAsync,
    isCreating: createSessionMutation.isPending,
    makeMove: moveMutation.mutateAsync,
    isMoving: moveMutation.isPending,
  }
}
