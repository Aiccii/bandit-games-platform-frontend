import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Paper,
  TextField,
} from '@mui/material'
import { ArrowBack, Edit, Save, Cancel } from '@mui/icons-material'
import { useProfile } from '../hooks/useProfile'
import { useSecurity } from '../hooks/useSecurity'

type ProfileFormData = {
  username: string
  givenName: string
  familyName: string
}

export function ProfilePage() {
  const navigate = useNavigate()
  const { loggedInUser, isAuthenticated } = useSecurity()
  const { user, isLoading, error, updateUser, isUpdating } = useProfile(loggedInUser?.id || '')

  const [isEditing, setIsEditing] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ProfileFormData>()

  const handleEdit = () => {
    if (user) {
      reset({
        username: user.username,
        givenName: user.givenName,
        familyName: user.familyName,
      })
      setIsEditing(true)
    }
  }

  const onSubmit = async (data: ProfileFormData) => {
    if (!user) return
    try {
      await updateUser({
        userId: user.id,
        username: data.username,
        email: user.email,
        givenName: data.givenName,
        familyName: data.familyName,
        role: user.role,
      })
      setIsEditing(false)
    } catch (err) {
      console.error('Failed to update profile:', err)
    }
  }

  if (!isAuthenticated()) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Please login to view your profile</Alert>
        <Button onClick={() => navigate('/games')} sx={{ mt: 2 }} startIcon={<ArrowBack />}>
          Back to Games
        </Button>
      </Container>
    )
  }

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress size={60} />
      </Box>
    )
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">Error loading profile: {error.message}</Alert>
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button onClick={() => navigate('/games')} sx={{ mb: 3 }} startIcon={<ArrowBack />}>
        Back to Games
      </Button>

      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
        My Profile
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">Profile Information</Typography>
          {!isEditing && (
            <Button startIcon={<Edit />} onClick={handleEdit}>
              Edit
            </Button>
          )}
        </Box>

        {isEditing ? (
          <form onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                label="Username"
                fullWidth
                {...register('username')}
              />
              <TextField
                label="First Name"
                fullWidth
                {...register('givenName')}
              />
              <TextField
                label="Last Name"
                fullWidth
                {...register('familyName')}
              />
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Save />}
                  disabled={isSubmitting || isUpdating}
                >
                  Save
                </Button>
                <Button startIcon={<Cancel />} onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
              </Box>
            </Box>
          </form>
        ) : (
          <Box>
            <Typography>
              <strong>Username:</strong> {user?.username}
            </Typography>
            <Typography>
              <strong>Email:</strong> {user?.email}
            </Typography>
            <Typography>
              <strong>Name:</strong> {user?.givenName} {user?.familyName}
            </Typography>
          </Box>
        )}
      </Paper>
    </Container>
  )
}
