import { useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  FormControlLabel,
  Switch,
  Alert,
  Tabs,
  Tab,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Stack,
} from '@mui/material'
import { Add as AddIcon, EmojiEvents as AchievementIcon, SportsEsports as GameIcon } from '@mui/icons-material'
import { useState } from 'react'
import { useAdmin } from '../hooks/useAdmin'
import { useGames } from '../hooks/useGames'
import { useSecurity } from '../hooks/useSecurity'
import { useNavigate } from 'react-router-dom'
import type { CreateGameRequest, CreateAchievementRequest } from '../model/Game'

interface CreateGameFormData {
  title: string
  description: string
  numberOfPlayers: number
  gameType: string
  hasAi: boolean
  aiLevels: string
  frontendUrl: string
}

interface CreateAchievementFormData {
  gameId: string
  name: string
  description: string
  criteria: string
}

export function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState(0)
  const navigate = useNavigate()
  const { isAuthenticated, hasRole, login } = useSecurity()
  const { data: games } = useGames()
  const {
    createGame,
    isCreatingGame,
    createGameError,
    createGameSuccess,
    resetCreateGame,
    createAchievement,
    isCreatingAchievement,
    createAchievementError,
    createAchievementSuccess,
    resetCreateAchievement,
  } = useAdmin()

  const gameForm = useForm<CreateGameFormData>({
    defaultValues: {
      title: '',
      description: '',
      numberOfPlayers: 2,
      gameType: '',
      hasAi: false,
      aiLevels: '',
      frontendUrl: '',
    },
  })

  const achievementForm = useForm<CreateAchievementFormData>({
    defaultValues: {
      gameId: '',
      name: '',
      description: '',
      criteria: '',
    },
  })

  const watchHasAi = gameForm.watch('hasAi')

  useEffect(() => {
    if (!isAuthenticated()) {
      login()
    } else if (!hasRole('ADMIN')) {
      navigate('/')
    }
  }, [isAuthenticated, hasRole, login, navigate])

  useEffect(() => {
    if (createGameSuccess) {
      gameForm.reset()
      const timer = setTimeout(() => resetCreateGame(), 3000)
      return () => clearTimeout(timer)
    }
  }, [createGameSuccess, gameForm, resetCreateGame])

  useEffect(() => {
    if (createAchievementSuccess) {
      achievementForm.reset()
      const timer = setTimeout(() => resetCreateAchievement(), 3000)
      return () => clearTimeout(timer)
    }
  }, [createAchievementSuccess, achievementForm, resetCreateAchievement])

  if (!isAuthenticated() || !hasRole('ADMIN')) {
    return null
  }

  function handleCreateGame(data: CreateGameFormData) {
    const request: CreateGameRequest = {
      title: data.title,
      description: data.description,
      numberOfPlayers: data.numberOfPlayers,
      gameType: data.gameType,
      hasAi: data.hasAi,
      aiLevels: data.aiLevels ? data.aiLevels.split(',').map((l) => l.trim()).filter(Boolean) : [],
      frontendUrl: data.frontendUrl || undefined,
    }
    createGame(request)
  }

  function handleCreateAchievement(data: CreateAchievementFormData) {
    const request: CreateAchievementRequest = {
      gameId: data.gameId,
      name: data.name,
      description: data.description,
      criteria: data.criteria,
    }
    createAchievement(request)
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper
        elevation={0}
        sx={{
          p: 4,
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
          borderRadius: 3,
          border: '1px solid rgba(99, 102, 241, 0.2)',
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            mb: 3,
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Admin Dashboard
        </Typography>

        <Tabs
          value={activeTab}
          onChange={(_, newValue) => setActiveTab(newValue)}
          sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab icon={<GameIcon />} label="Create Game" iconPosition="start" />
          <Tab icon={<AchievementIcon />} label="Create Achievement" iconPosition="start" />
        </Tabs>

        {activeTab === 0 && (
          <Box component="form" onSubmit={gameForm.handleSubmit(handleCreateGame)}>
            <Stack spacing={3}>
              {createGameSuccess && (
                <Alert severity="success">Game created successfully!</Alert>
              )}
              {createGameError && (
                <Alert severity="error">
                  Failed to create game: {createGameError.message}
                </Alert>
              )}

              <TextField
                label="Title"
                fullWidth
                required
                {...gameForm.register('title', { required: 'Title is required' })}
                error={!!gameForm.formState.errors.title}
                helperText={gameForm.formState.errors.title?.message}
              />

              <TextField
                label="Description"
                fullWidth
                required
                multiline
                rows={3}
                {...gameForm.register('description', { required: 'Description is required' })}
                error={!!gameForm.formState.errors.description}
                helperText={gameForm.formState.errors.description?.message}
              />

              <TextField
                label="Number of Players"
                type="number"
                fullWidth
                required
                {...gameForm.register('numberOfPlayers', {
                  required: 'Number of players is required',
                  valueAsNumber: true,
                  min: { value: 1, message: 'Minimum 1 player' },
                })}
                error={!!gameForm.formState.errors.numberOfPlayers}
                helperText={gameForm.formState.errors.numberOfPlayers?.message}
              />

              <TextField
                label="Game Type"
                fullWidth
                required
                placeholder="e.g., STRATEGY, PUZZLE, ARCADE"
                {...gameForm.register('gameType', { required: 'Game type is required' })}
                error={!!gameForm.formState.errors.gameType}
                helperText={gameForm.formState.errors.gameType?.message}
              />

              <Controller
                name="hasAi"
                control={gameForm.control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <Switch
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                      />
                    }
                    label="Has AI Opponent"
                  />
                )}
              />

              {watchHasAi && (
                <TextField
                  label="AI Levels"
                  fullWidth
                  placeholder="e.g., easy, medium, hard (comma-separated)"
                  {...gameForm.register('aiLevels')}
                  helperText="Enter AI difficulty levels separated by commas"
                />
              )}

              <TextField
                label="Frontend URL (optional)"
                fullWidth
                placeholder="e.g., http://localhost:3001"
                {...gameForm.register('frontendUrl')}
                helperText="Leave empty for internal games"
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                disabled={isCreatingGame}
                sx={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  fontWeight: 600,
                  py: 1.5,
                }}
              >
                {isCreatingGame ? 'Creating...' : 'Create Game'}
              </Button>
            </Stack>
          </Box>
        )}

        {activeTab === 1 && (
          <Box component="form" onSubmit={achievementForm.handleSubmit(handleCreateAchievement)}>
            <Stack spacing={3}>
              {createAchievementSuccess && (
                <Alert severity="success">Achievement created successfully!</Alert>
              )}
              {createAchievementError && (
                <Alert severity="error">
                  Failed to create achievement: {createAchievementError.message}
                </Alert>
              )}

              <Controller
                name="gameId"
                control={achievementForm.control}
                rules={{ required: 'Game is required' }}
                render={({ field }) => (
                  <FormControl fullWidth required error={!!achievementForm.formState.errors.gameId}>
                    <InputLabel>Game</InputLabel>
                    <Select {...field} label="Game">
                      {games?.map((game) => (
                        <MenuItem key={game.id} value={game.id}>
                          {game.title}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                )}
              />

              <TextField
                label="Achievement Name"
                fullWidth
                required
                {...achievementForm.register('name', { required: 'Name is required' })}
                error={!!achievementForm.formState.errors.name}
                helperText={achievementForm.formState.errors.name?.message}
              />

              <TextField
                label="Description"
                fullWidth
                required
                multiline
                rows={2}
                {...achievementForm.register('description', { required: 'Description is required' })}
                error={!!achievementForm.formState.errors.description}
                helperText={achievementForm.formState.errors.description?.message}
              />

              <Box>
                <TextField
                  label="Criteria"
                  fullWidth
                  required
                  placeholder="e.g., wins >= 5"
                  {...achievementForm.register('criteria', { required: 'Criteria is required' })}
                  error={!!achievementForm.formState.errors.criteria}
                  helperText={achievementForm.formState.errors.criteria?.message}
                />
                <Box sx={{ mt: 1 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                    Supported criteria formats:
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    <Chip size="small" label="wins >= N" variant="outlined" />
                    <Chip size="small" label="streak >= N" variant="outlined" />
                    <Chip size="small" label="beat_hard_ai = true" variant="outlined" />
                    <Chip size="small" label="min_moves_win = true" variant="outlined" />
                  </Stack>
                </Box>
              </Box>

              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<AddIcon />}
                disabled={isCreatingAchievement}
                sx={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                  fontWeight: 600,
                  py: 1.5,
                }}
              >
                {isCreatingAchievement ? 'Creating...' : 'Create Achievement'}
              </Button>
            </Stack>
          </Box>
        )}
      </Paper>
    </Container>
  )
}
