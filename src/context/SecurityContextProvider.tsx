import { PropsWithChildren, useEffect, useState, useRef } from 'react'
import Keycloak from 'keycloak-js'
import { isExpired, decodeToken } from 'react-jwt'
import { addAccessTokenToAuthHeader, removeAccessTokenFromAuthHeader } from '../services/auth'
import { autoRegisterUser, getUserByEmail } from '../services/userService'
import SecurityContext from './SecurityContext'
import type { User } from '../model/user'

let keycloakInstance: Keycloak | null = null
let keycloakInitialized = false

function getKeycloakInstance() {
  if (!keycloakInstance) {
    keycloakInstance = new Keycloak({
      url: import.meta.env.VITE_KC_URL,
      realm: import.meta.env.VITE_KC_REALM,
      clientId: import.meta.env.VITE_KC_CLIENT_ID,
    })
  }
  return keycloakInstance
}

const keycloak = getKeycloakInstance()

export default function SecurityContextProvider({ children }: PropsWithChildren) {
  const [loggedInUser, setLoggedInUser] = useState<User | undefined>(undefined)
  const [isInitialised, setIsInitialised] = useState(keycloakInitialized)
  const initRef = useRef(false)

  useEffect(() => {
    if (!keycloakInitialized && !initRef.current) {
      initRef.current = true
      keycloak.init({
        onLoad: 'check-sso',
        pkceMethod: 'S256',
        redirectUri: window.location.origin + '/'
      }).then(async (authenticated: boolean) => {
        keycloakInitialized = true
        setIsInitialised(true)
        if (authenticated && keycloak.token) {
          addAccessTokenToAuthHeader(keycloak.token)
          await registerAndLoadUser()
        }
      }).catch((error: Error) => {
        console.error('Keycloak initialization failed:', error)
        keycloakInitialized = true
        setIsInitialised(true)
      })
    } else if (keycloakInitialized) {
      setIsInitialised(true)
    }
  }, [])

  keycloak.onAuthSuccess = async () => {
    addAccessTokenToAuthHeader(keycloak.token)
    await registerAndLoadUser()
  }

  keycloak.onTokenExpired = () => {
    keycloak.updateToken(-1).then(async () => {
      addAccessTokenToAuthHeader(keycloak.token)
      await registerAndLoadUser()
    })
  }

  keycloak.onAuthLogout = () => {
    removeAccessTokenFromAuthHeader()
    setLoggedInUser(undefined)
  }

  async function registerAndLoadUser() {
    if (!keycloak.token) return

    const decoded = decodeToken<{
      preferred_username: string
      email: string
      realm_access: { roles: string[] }
    }>(keycloak.token)

    if (!decoded) return

    try {
      await autoRegisterUser()
      const backendUser = await getUserByEmail(decoded.email)
      setLoggedInUser({
        id: backendUser.id,
        name: decoded.preferred_username,
        email: decoded.email,
        roles: decoded.realm_access?.roles || []
      })
    } catch {
      setLoggedInUser({
        name: decoded.preferred_username,
        email: decoded.email,
        roles: decoded.realm_access?.roles || []
      })
    }
  }

  function isAuthenticated() {
    if (keycloak.token) return !isExpired(keycloak.token)
    return false
  }

  function login() {
    keycloak.login({
      redirectUri: window.location.origin + '/'
    })
  }

  function logout() {
    keycloak.logout()
  }

  function hasRole(role: string) {
    const roleLower = role.toLowerCase()
    return loggedInUser?.roles.some(r => r.toLowerCase() === roleLower) || false
  }

  return (
    <SecurityContext.Provider value={{
      isInitialised,
      isAuthenticated,
      loggedInUser,
      login,
      logout,
      hasRole
    }}>
      {children}
    </SecurityContext.Provider>
  )
}
