import { createContext } from 'react'
import type { User } from '../model/user'

export type SecurityContext = {
  isInitialised: boolean
  isAuthenticated: () => boolean
  loggedInUser: User | undefined
  login: () => void
  logout: () => void
  hasRole: (role: string) => boolean
}

export default createContext<SecurityContext>({
  isInitialised: false,
  isAuthenticated: () => false,
  loggedInUser: undefined,
  login: () => {},
  logout: () => {},
  hasRole: () => false,
})
