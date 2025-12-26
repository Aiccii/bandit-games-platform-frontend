import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getMyInvitations,
  inviteToLobby,
  acceptInvitation,
  declineInvitation,
} from '../services/lobbyService'

export const useInvitations = (userId: string | undefined) => {
  const queryClient = useQueryClient()

  const invitationsQuery = useQuery({
    queryKey: ['invitations', userId],
    queryFn: () => getMyInvitations(userId!),
    enabled: !!userId,
    refetchInterval: 5000, // Poll every 5 seconds for new invitations
  })

  const inviteMutation = useMutation({
    mutationFn: ({ lobbyId, friendId }: { lobbyId: string; friendId: string }) =>
      inviteToLobby(lobbyId, userId!, friendId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invitations'] })
    },
  })

  const acceptMutation = useMutation({
    mutationFn: (invitationId: string) => acceptInvitation(invitationId, userId!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invitations'] })
      queryClient.invalidateQueries({ queryKey: ['lobbies'] })
    },
  })

  const declineMutation = useMutation({
    mutationFn: (invitationId: string) => declineInvitation(invitationId, userId!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invitations'] })
    },
  })

  return {
    invitations: invitationsQuery.data || [],
    isLoading: invitationsQuery.isLoading,
    error: invitationsQuery.error,
    inviteFriend: inviteMutation.mutateAsync,
    acceptInvitation: acceptMutation.mutateAsync,
    declineInvitation: declineMutation.mutateAsync,
    isInviting: inviteMutation.isPending,
    isAccepting: acceptMutation.isPending,
    isDeclining: declineMutation.isPending,
  }
}
