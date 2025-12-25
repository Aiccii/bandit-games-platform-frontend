import api from './api'
import type { BackendUser } from '../model/user'

export const autoRegisterUser = async (): Promise<void> => {
  await api.get('/')
}

export const getUserByEmail = async (email: string): Promise<BackendUser> => {
  const response = await api.get<BackendUser>(`/users/email/${email}`)
  return response.data
}

export const getUserById = async (id: string): Promise<BackendUser> => {
  const response = await api.get<BackendUser>(`/users/${id}`)
  return response.data
}

export const searchUsersByUsername = async (username: string): Promise<BackendUser[]> => {
  const response = await api.get<BackendUser[]>(`/users/search/username?username=${username}`)
  return response.data
}

export const searchUsersByEmail = async (email: string): Promise<BackendUser[]> => {
  const response = await api.get<BackendUser[]>(`/users/search/email?email=${email}`)
  return response.data
}

export const searchUsers = async (query: string): Promise<BackendUser[]> => {
  const response = await api.get<BackendUser[]>(`/users/search?query=${query}`)
  return response.data
}

export type UpdateUserDto = {
  userId: string
  username: string
  email: string
  givenName: string
  familyName: string
  role: string
}

export const updateUser = async (user: UpdateUserDto): Promise<void> => {
  await api.put('/users', user)
}
