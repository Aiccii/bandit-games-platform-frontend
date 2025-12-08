import axios from 'axios'

export function addAccessTokenToAuthHeader(token: string | undefined) {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
  }
}

export function removeAccessTokenFromAuthHeader() {
  delete axios.defaults.headers.common['Authorization']
}
