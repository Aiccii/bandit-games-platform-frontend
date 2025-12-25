export type FriendRequest = {
  id: string
  otherUserId: string
  otherUserUsername: string
  otherUserFirstName: string
  otherUserLastName: string
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED'
  requestedAt: string
}

export type Friendship = {
  id: string
  friendId: string
  friendUsername: string
  friendFirstName: string
  friendLastName: string
  createdAt: string
}

export type CreateFriendRequestDto = {
  receiverUsername: string
}
