export type FriendRequest = {
  id: string
  senderUsername: string
  receiverUsername: string
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED'
  requestedAt: string
}

export type Friendship = {
  id: string
  friendUsername: string
  createdAt: string
}

export type CreateFriendRequestDto = {
  receiverUsername: string
}
