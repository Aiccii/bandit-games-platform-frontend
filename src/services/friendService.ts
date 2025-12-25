import api from './api'
import type { FriendRequest, Friendship, CreateFriendRequestDto } from '../model/Friend'

export const getSentFriendRequests = async (): Promise<FriendRequest[]> => {
  const response = await api.get<FriendRequest[]>('/my-friend-requests/sent')
  return response.data
}

export const getReceivedFriendRequests = async (): Promise<FriendRequest[]> => {
  const response = await api.get<FriendRequest[]>('/my-friend-requests/received')
  return response.data
}

export const createFriendRequest = async (request: CreateFriendRequestDto): Promise<void> => {
  await api.post('/create-friend-request', request)
}

export const acceptFriendRequest = async (friendRequestId: string): Promise<void> => {
  await api.put(`/accept-friend-request/${friendRequestId}`)
}

export const rejectFriendRequest = async (friendRequestId: string): Promise<void> => {
  await api.put(`/reject-friend-request/${friendRequestId}`)
}

export const getMyFriendships = async (): Promise<Friendship[]> => {
  const response = await api.get<Friendship[]>('/my-friendships')
  return response.data
}
