import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  ToggleButtonGroup,
  ToggleButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material'
import { ArrowBack, Add, PlayArrow, Group, SmartToy, Person, Psychology, Delete } from '@mui/icons-material'
import { useLobby } from '../hooks/useLobby'
import { useSecurity } from '../hooks/useSecurity'
import { useGameDetails } from '../hooks/useGameDetails'
import { createLobby as createLobbyApi } from '../services/lobbyService'
import { createSession, getActiveSession } from '../services/gameSessionService'
import type { GameMode, AIDifficulty, PlayerSymbol } from '../model/GameSession'

type CreateLobbyFormData = {
  // Backend only requires gameId, which comes from the URL
}

type QuickPlayFormData = {
  mode: GameMode
  playerSymbol: PlayerSymbol
  aiDifficulty: AIDifficulty
}

export function LobbyPage() {
  const navigate = useNavigate()
  const { gameId } = useParams<{ gameId: string }>()
  const { loggedInUser, isAuthenticated } = useSecurity()
  const { game } = useGameDetails(gameId || '')
  const { lobbies, isLoading, error, createLobby, joinLobby, startGame, deleteLobby, isCreating, isDeleting } = useLobby(gameId || '')

  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [quickPlayDialogOpen, setQuickPlayDialogOpen] = useState(false)
  const [isStartingQuickPlay, setIsStartingQuickPlay] = useState(false)
  const [isCheckingActiveSession, setIsCheckingActiveSession] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<CreateLobbyFormData>()

  const {
    control: quickPlayControl,
    handleSubmit: handleQuickPlaySubmit,
    watch: watchQuickPlay,
  } = useForm<QuickPlayFormData>({
    defaultValues: {
      mode: 'pvai',
      playerSymbol: 'X',
      aiDifficulty: 'intermediate',
    },
  })

  const selectedMode = watchQuickPlay('mode')

  const onSubmit = async () => {
    if (!loggedInUser?.id || !gameId) return
    try {
      await createLobby({
        userId: loggedInUser.id,
        request: { gameId },
      })
      setCreateDialogOpen(false)
      reset()
    } catch (err) {
      console.error('Failed to create lobby:', err)
    }
  }

  const onQuickPlay = async (data: QuickPlayFormData) => {
    if (!loggedInUser?.id || !gameId || isStartingQuickPlay) return
    setIsStartingQuickPlay(true)
    setErrorMessage(null)

    setQuickPlayDialogOpen(false)

    try {
      // Always create a lobby first - required for game state initialization
      console.log('Creating lobby for quick play...')
      const lobby = await createLobbyApi(loggedInUser.id, {
        gameId,
      })
      console.log('Lobby created:', lobby)

      const sessionRequest = {
        lobbyId: lobby.id,
        gameId,
        participants: [loggedInUser.id],
        mode: data.mode,
        playerSymbol: data.playerSymbol,
        ...(data.mode === 'pvai' && { aiDifficulty: data.aiDifficulty }),
        ...(data.mode === 'pvai' && data.aiDifficulty === 'adaptive' && { adaptive_difficulty: true }),
      }
      console.log('Creating session with request:', sessionRequest)

      const session = await createSession(sessionRequest)
      console.log('Session created:', session)
      // Don't cache session here - let PlayPage fetch fresh data with externalGameId
      navigate(`/play/${gameId}/${lobby.id}?sessionId=${session.id}`)
    } catch (err: any) {
      console.error('Failed to start quick play:', err)
      if (err?.response?.status === 409) {
        setErrorMessage('You already have an active lobby. Please delete it first or continue your existing game.')
      } else if (err?.response?.data) {
        setErrorMessage(err.response.data)
      } else {
        setErrorMessage('Failed to start game. Please try again.')
      }
    } finally {
      setIsStartingQuickPlay(false)
    }
  }

  const handleJoinLobby = async (lobbyId: string) => {
    if (!loggedInUser?.id) return
    try {
      await joinLobby({ lobbyId, userId: loggedInUser.id })
    } catch (err) {
      console.error('Failed to join lobby:', err)
    }
  }

  const handleStartGame = async (lobbyId: string) => {
    if (!loggedInUser?.id) return
    try {
      await startGame({ lobbyId, userId: loggedInUser.id })
      navigate(`/play/${gameId}/${lobbyId}`)
    } catch (err) {
      console.error('Failed to start game:', err)
    }
  }

  const handleDeleteLobby = async (lobbyId: string) => {
    if (!loggedInUser?.id) return
    try {
      await deleteLobby({ lobbyId, userId: loggedInUser.id })
    } catch (err) {
      console.error('Failed to delete lobby:', err)
    }
  }

  const handlePlayNowClick = async () => {
    if (!loggedInUser?.id || !gameId) return
    setIsCheckingActiveSession(true)
    try {
      const activeSession = await getActiveSession(loggedInUser.id)
      if (activeSession) {
        // User has an active session, redirect to the game
        navigate(`/play/${gameId}/${activeSession.lobbyId}?sessionId=${activeSession.id}`)
      } else {
        // No active session, show quick play dialog
        setQuickPlayDialogOpen(true)
      }
    } catch (err) {
      console.error('Failed to check active session:', err)
      // On error, show quick play dialog anyway
      setQuickPlayDialogOpen(true)
    } finally {
      setIsCheckingActiveSession(false)
    }
  }

  if (!isAuthenticated()) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Please login to access the lobby</Alert>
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
        <Alert severity="error">Error loading lobbies: {error.message}</Alert>
        <Button onClick={() => navigate('/games')} sx={{ mt: 2 }} startIcon={<ArrowBack />}>
          Back to Games
        </Button>
      </Container>
    )
  }

  const myLobby = lobbies.find((l) => l.participants.includes(loggedInUser?.id || ''))
  const availableLobbies = lobbies.filter((l) => l.status === 'WAITING')

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button onClick={() => navigate(`/games/${gameId}`)} sx={{ mb: 3 }} startIcon={<ArrowBack />}>
        Back to {game?.title || 'Game'}
      </Button>

      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
        {game?.title} - Lobby
      </Typography>

      <Paper sx={{ p: 3, mb: 4, background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: 'white' }}>
        <Typography variant="h6" gutterBottom>
          Quick Play
        </Typography>
        <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
          Start a game instantly against AI or ML opponents
        </Typography>
        <Button
          variant="contained"
          startIcon={isCheckingActiveSession ? <CircularProgress size={20} color="inherit" /> : <PlayArrow />}
          onClick={handlePlayNowClick}
          disabled={isCheckingActiveSession}
          sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
        >
          {isCheckingActiveSession ? 'Checking...' : 'Play Now'}
        </Button>
      </Paper>

      {errorMessage && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setErrorMessage(null)}>
          {errorMessage}
        </Alert>
      )}

      {myLobby ? (
        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" gutterBottom>
            Your Lobby
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Chip
              icon={<Group />}
              label={`${myLobby.currentPlayers}/${myLobby.maxPlayers} players`}
            />
            <Chip label={myLobby.status} color={myLobby.status === 'WAITING' ? 'warning' : 'success'} />
          </Box>
          {myLobby.createdBy === loggedInUser?.id && myLobby.status === 'WAITING' && (
            <Button
              variant="contained"
              startIcon={<PlayArrow />}
              onClick={() => handleStartGame(myLobby.id)}
              disabled={myLobby.currentPlayers < myLobby.minPlayers}
            >
              Start Game
            </Button>
          )}
        </Paper>
      ) : (
        <Box sx={{ mb: 4 }}>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setCreateDialogOpen(true)}
            sx={{ mb: 2 }}
          >
            Create Lobby
          </Button>
        </Box>
      )}

      <Typography variant="h6" gutterBottom>
        Available Lobbies
      </Typography>

      {availableLobbies.length > 0 ? (
        <Paper>
          <List>
            {availableLobbies.map((lobby) => {
              const isMyLobby = lobby.createdBy === loggedInUser?.id
              return (
                <ListItem key={lobby.id} divider>
                  <ListItemText
                    primary={isMyLobby ? 'Your Lobby' : `Lobby by ${lobby.createdBy.slice(0, 8)}...`}
                    secondary={`${lobby.currentPlayers}/${lobby.maxPlayers} players`}
                  />
                  <ListItemSecondaryAction>
                    {isMyLobby ? (
                      <Button
                        variant="outlined"
                        size="small"
                        color="error"
                        startIcon={<Delete />}
                        onClick={() => handleDeleteLobby(lobby.id)}
                        disabled={isDeleting}
                      >
                        Delete
                      </Button>
                    ) : (
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleJoinLobby(lobby.id)}
                        disabled={!!myLobby}
                      >
                        Join
                      </Button>
                    )}
                  </ListItemSecondaryAction>
                </ListItem>
              )
            })}
          </List>
        </Paper>
      ) : (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography color="text.secondary">No lobbies available. Create one!</Typography>
        </Paper>
      )}

      <Dialog open={createDialogOpen} onClose={() => setCreateDialogOpen(false)}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle>Create Lobby</DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Create a lobby for {game?.title}. Other players can join and you can start the game when ready.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setCreateDialogOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={isSubmitting || isCreating}>
              {isCreating ? 'Creating...' : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Dialog open={quickPlayDialogOpen} onClose={() => setQuickPlayDialogOpen(false)} maxWidth="xs" fullWidth>
        <form onSubmit={handleQuickPlaySubmit(onQuickPlay)}>
          <DialogTitle>Quick Play</DialogTitle>
          <DialogContent>
            <Typography variant="subtitle2" sx={{ mb: 1, mt: 1 }}>
              Game Mode
            </Typography>
            <Controller
              name="mode"
              control={quickPlayControl}
              render={({ field }) => (
                <ToggleButtonGroup {...field} exclusive fullWidth sx={{ mb: 3 }}>
                  <ToggleButton value="pvai">
                    <SmartToy sx={{ mr: 1 }} /> vs AI
                  </ToggleButton>
                  <ToggleButton value="pvml">
                    <Psychology sx={{ mr: 1 }} /> vs ML
                  </ToggleButton>
                  <ToggleButton value="pvp">
                    <Person sx={{ mr: 1 }} /> PvP
                  </ToggleButton>
                </ToggleButtonGroup>
              )}
            />

            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Your Symbol
            </Typography>
            <Controller
              name="playerSymbol"
              control={quickPlayControl}
              render={({ field }) => (
                <ToggleButtonGroup {...field} exclusive fullWidth sx={{ mb: 3 }}>
                  <ToggleButton value="X">X (First)</ToggleButton>
                  <ToggleButton value="O">O (Second)</ToggleButton>
                </ToggleButtonGroup>
              )}
            />

            {selectedMode === 'pvai' && (
              <Controller
                name="aiDifficulty"
                control={quickPlayControl}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>AI Difficulty</InputLabel>
                    <Select {...field} label="AI Difficulty">
                      <MenuItem value="random">Random</MenuItem>
                      <MenuItem value="beginner">Beginner</MenuItem>
                      <MenuItem value="intermediate">Intermediate</MenuItem>
                      <MenuItem value="advanced">Advanced</MenuItem>
                      <MenuItem value="expert">Expert</MenuItem>
                      <MenuItem value="adaptive">Adaptive</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setQuickPlayDialogOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={isStartingQuickPlay}>
              {isStartingQuickPlay ? 'Starting...' : 'Start Game'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Container>
  )
}
