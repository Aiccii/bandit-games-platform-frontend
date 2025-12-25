export type User = {
  id?: string
  name: string
  email: string
  roles: string[]
}

export type BackendUser = {
  id: string
  username: string
  email: string
  givenName: string
  familyName: string
  role: string
  keycloakId: string
}
