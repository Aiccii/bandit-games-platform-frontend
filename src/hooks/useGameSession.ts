import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createSession, getSession, getGameState, makeMove } from '../services/gameSessionService'
import type { TicTacToeMove, CreateSessionRequest } from '../model/GameSession'

export const useGameSession = (sessionId: string | undefined | null) => {
  const queryClient = useQueryClient()
  const validSessionId = sessionId && sessionId.length > 0 ? sessionId : null

  const sessionQuery = useQuery({
    queryKey: ['session', validSessionId],
    queryFn: () => {
      if (!validSessionId) throw new Error('No valid session ID')
      return getSession(validSessionId)
    },
    enabled: !!validSessionId,
    refetchInterval: (query) => {
      const data = query.state.data
      // Keep polling while waiting for players OR waiting for externalGameId to be set
      if (data?.status === 'WAITING' || !data?.externalGameId) return 1000
      return false
    },
  })

  // Poll state when session exists (WAITING, IN_PROGRESS, etc.)
  const canFetchState = !!sessionQuery.data

  const stateQuery = useQuery({
    queryKey: ['gameState', validSessionId],
    queryFn: () => {
      if (!validSessionId) throw new Error('No valid session ID')
      return getGameState(validSessionId)
    },
    enabled: !!validSessionId && canFetchState,
    retry: 3,
    retryDelay: 500,
    refetchInterval: (query) => {
      const data = query.state.data
      // Keep polling if no data yet (waiting for backend to create game)
      if (!data) return 1000
      // Stop polling if winner is set (game over)
      if (data.winner != null) return false
      // Stop polling if game is over (x_wins, o_wins, draw)
      if (data.gameStatus && data.gameStatus !== 'ongoing') return false
      // Keep polling if gameStatus is null or ongoing
      if (!validSessionId || !canFetchState) return false
      // Poll every 1 second for PvP, 2.5 seconds for AI games
      const isPvP = sessionQuery.data?.gameMode === 'pvp'
      return isPvP ? 1000 : 2500
    },
  })

  const createSessionMutation = useMutation({
    mutationFn: (request: CreateSessionRequest) => createSession(request),
    onSuccess: (session) => {
      queryClient.setQueryData(['session', session.id], session)
    },
  })

  const moveMutation = useMutation({
    mutationFn: ({ playerId, move }: { playerId: string; move: TicTacToeMove }) => {
      if (!validSessionId) throw new Error('No valid session ID')
      return makeMove(validSessionId, playerId, move)
    },
    onSuccess: () => {
      console.log('Move successful, refetching game state...')
      // Don't set query data from move response - it may not contain full game state
      // Instead, refetch to get the latest state including AI's move
      const refetch = () => {
        queryClient.refetchQueries({ queryKey: ['gameState', validSessionId] })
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
    // Only show session errors, not state errors (404 is expected initially while game is being created)
    error: sessionQuery.error,
    createSession: createSessionMutation.mutateAsync,
    isCreating: createSessionMutation.isPending,
    makeMove: moveMutation.mutateAsync,
    isMoving: moveMutation.isPending,
  }
}
