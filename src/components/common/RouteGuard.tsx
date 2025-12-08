import { PropsWithChildren, useEffect } from 'react'
import { Box, CircularProgress, Typography } from '@mui/material'
import { useSecurity } from '../../hooks/useSecurity'

type RouteGuardProps = PropsWithChildren<{
  requiredRole?: string
}>

export function RouteGuard({ children, requiredRole }: RouteGuardProps) {
  const { isInitialised, isAuthenticated, hasRole, login } = useSecurity()

  useEffect(() => {
    if (isInitialised && !isAuthenticated()) {
      login()
    }
  }, [isInitialised, isAuthenticated, login])

  if (!isInitialised) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    )
  }

  if (!isAuthenticated()) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <Typography>Redirecting to login...</Typography>
      </Box>
    )
  }

  if (requiredRole && !hasRole(requiredRole)) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <Typography color="error">Access denied. You need the "{requiredRole}" role to view this page.</Typography>
      </Box>
    )
  }

  return <>{children}</>
}
