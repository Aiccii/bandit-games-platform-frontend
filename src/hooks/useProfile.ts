import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getUserById, updateUser, type UpdateUserDto } from '../services/userService'

export const useProfile = (userId: string) => {
  const queryClient = useQueryClient()

  const userQuery = useQuery({
    queryKey: ['user', userId],
    queryFn: () => getUserById(userId),
    enabled: !!userId,
  })

  const updateUserMutation = useMutation({
    mutationFn: (user: UpdateUserDto) => updateUser(user),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user', userId] })
    },
  })

  return {
    user: userQuery.data,
    isLoading: userQuery.isLoading,
    error: userQuery.error,
    updateUser: updateUserMutation.mutateAsync,
    isUpdating: updateUserMutation.isPending,
  }
}
