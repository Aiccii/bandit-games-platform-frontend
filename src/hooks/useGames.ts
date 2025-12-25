import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchAllGames } from '../services/gameService'

export const useGames = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const queryResult = useQuery({
    queryKey: ['games'],
    queryFn: fetchAllGames,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 2,
  })

  const filteredGames = queryResult.data?.filter((game) => {
    if (!searchTerm) return true
    return (
      game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      game.description.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  return {
    ...queryResult,
    data: filteredGames || queryResult.data,
    searchTerm,
    setSearchTerm,
  }
}
