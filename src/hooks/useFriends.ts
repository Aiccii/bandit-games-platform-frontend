import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  getSentFriendRequests,
  getReceivedFriendRequests,
  createFriendRequest,
  acceptFriendRequest,
  rejectFriendRequest,
  getMyFriendships,
} from '../services/friendService'
import type { CreateFriendRequestDto } from '../model/Friend'

export const useFriends = () => {
  const queryClient = useQueryClient()

  const friendshipsQuery = useQuery({
    queryKey: ['friendships'],
    queryFn: getMyFriendships,
  })

  const sentRequestsQuery = useQuery({
    queryKey: ['friendRequests', 'sent'],
    queryFn: getSentFriendRequests,
  })

  const receivedRequestsQuery = useQuery({
    queryKey: ['friendRequests', 'received'],
    queryFn: getReceivedFriendRequests,
  })

  const sendRequestMutation = useMutation({
    mutationFn: (request: CreateFriendRequestDto) => createFriendRequest(request),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['friendRequests'] })
    },
  })

  const acceptRequestMutation = useMutation({
    mutationFn: (friendRequestId: string) => acceptFriendRequest(friendRequestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['friendRequests'] })
      queryClient.invalidateQueries({ queryKey: ['friendships'] })
    },
  })

  const rejectRequestMutation = useMutation({
    mutationFn: (friendRequestId: string) => rejectFriendRequest(friendRequestId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['friendRequests'] })
    },
  })

  return {
    friendships: friendshipsQuery.data || [],
    sentRequests: sentRequestsQuery.data || [],
    receivedRequests: receivedRequestsQuery.data || [],
    isLoading: friendshipsQuery.isLoading || sentRequestsQuery.isLoading || receivedRequestsQuery.isLoading,
    error: friendshipsQuery.error || sentRequestsQuery.error || receivedRequestsQuery.error,
    sendFriendRequest: sendRequestMutation.mutateAsync,
    acceptRequest: acceptRequestMutation.mutateAsync,
    rejectRequest: rejectRequestMutation.mutateAsync,
    isSending: sendRequestMutation.isPending,
  }
}
