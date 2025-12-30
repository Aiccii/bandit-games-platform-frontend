import { useState, useEffect, useMemo } from 'react'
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
  IconButton,
} from '@mui/material'
import { ArrowBack, Add, PlayArrow, Group, SmartToy, Person, Psychology, Delete, ExitToApp, PersonAdd, Check, Close, Mail, Public, Lock } from '@mui/icons-material'
import { useLobby } from '../hooks/useLobby'
import { useSecurity } from '../hooks/useSecurity'
import { useGameDetails } from '../hooks/useGameDetails'
import { useFriends } from '../hooks/useFriends'
import { useInvitations } from '../hooks/useInvitations'
import { createLobby as createLobbyApi } from '../services/lobbyService'
import { createSession, getActiveSession } from '../services/gameSessionService'
import type { GameMode, AIDifficulty, PlayerSymbol } from '../model/GameSession'
import type { LobbyVisibility } from '../model/Lobby'

type CreateLobbyFormData = {
  visibility: LobbyVisibility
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
  const { lobbies, isLoading, error, createLobby, joinLobby, leaveLobby, startGame, deleteLobby, isCreating, isLeaving, isDeleting } = useLobby(gameId || '', loggedInUser?.id)
  const { friendships } = useFriends()
  const { invitations, inviteFriend, acceptInvitation, declineInvitation, isInviting, isAccepting, isDeclining } = useInvitations(loggedInUser?.id)

  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false)
  const [invitedFriends, setInvitedFriends] = useState<Set<string>>(new Set())
  const [quickPlayDialogOpen, setQuickPlayDialogOpen] = useState(false)
  const [isStartingQuickPlay, setIsStartingQuickPlay] = useState(false)
  const [isCheckingActiveSession, setIsCheckingActiveSession] = useState(false)
  const [isCheckingOnLoad, setIsCheckingOnLoad] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // Compute myLobby early so we can use it in effects
  const myLobby = useMemo(
    () => lobbies.find((l) => l.participants.includes(loggedInUser?.id || '')),
    [lobbies, loggedInUser?.id]
  )

  // Check if user joined someone else's lobby (not their own)
  const isInOthersLobby = myLobby && myLobby.createdBy !== loggedInUser?.id

  // Check for active session on page load and redirect if found
  useEffect(() => {
    const checkActiveSession = async () => {
      if (!loggedInUser?.id || !gameId) {
        setIsCheckingOnLoad(false)
        return
      }
      try {
        const activeSession = await getActiveSession(loggedInUser.id)
        if (activeSession) {
          navigate(`/play/${gameId}/${activeSession.lobbyId}?sessionId=${activeSession.id}`, { replace: true })
        }
      } catch (err) {
        console.error('Failed to check active session on load:', err)
      } finally {
        setIsCheckingOnLoad(false)
      }
    }
    checkActiveSession()
  }, [loggedInUser?.id, gameId, navigate])

  // Poll for active session every second when user is in someone else's lobby
  useEffect(() => {
    if (!isInOthersLobby || !loggedInUser?.id || !gameId) return

    const userId = loggedInUser.id
    const pollActiveSession = async () => {
      try {
        const activeSession = await getActiveSession(userId)
        if (activeSession) {
          // Check if this is an external game
          if (game?.frontendUrl) {
            // External game (e.g., Chess) - redirect to external frontend
            const params = new URLSearchParams({
              sessionId: activeSession.id,
              odId: activeSession.gameId,
              odUserId: userId,
            })
            window.location.href = `${game.frontendUrl}?${params}`
          } else {
            // Internal game (TicTacToe) - navigate to PlayPage
            navigate(`/play/${gameId}/${activeSession.lobbyId}?sessionId=${activeSession.id}`, { replace: true })
          }
        }
      } catch (err) {
        console.error('Failed to poll active session:', err)
      }
    }

    const intervalId = setInterval(pollActiveSession, 1000)
    return () => clearInterval(intervalId)
  }, [isInOthersLobby, loggedInUser?.id, gameId, game?.frontendUrl, navigate])

  const {
    control: createLobbyControl,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<CreateLobbyFormData>({
    defaultValues: {
      visibility: 'PUBLIC',
    },
  })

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

  const onSubmit = async (data: CreateLobbyFormData) => {
    if (!loggedInUser?.id || !gameId) return
    try {
      await createLobby({
        userId: loggedInUser.id,
        request: { gameId, visibility: data.visibility },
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
      const response = await startGame({ lobbyId, userId: loggedInUser.id })

      // Use frontendUrl from response, or fall back to game details
      const externalUrl = response.frontendUrl || game?.frontendUrl

      if (externalUrl) {
        // External game (e.g., Chess) - redirect to external frontend
        const params = new URLSearchParams({
          sessionId: response.sessionId,
          odId: response.gameId,
          odUserId: loggedInUser.id,
        })
        window.location.href = `${externalUrl}?${params}`
      } else {
        // Internal game (TicTacToe) - navigate to PlayPage
        navigate(`/play/${gameId}/${lobbyId}?sessionId=${response.sessionId}`)
      }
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

  const handleLeaveLobby = async (lobbyId: string) => {
    if (!loggedInUser?.id) return
    try {
      await leaveLobby({ lobbyId, userId: loggedInUser.id })
    } catch (err) {
      console.error('Failed to leave lobby:', err)
    }
  }

  const handleInviteFriend = async (friendId: string) => {
    if (!myLobby) return
    try {
      await inviteFriend({ lobbyId: myLobby.id, friendId })
      setInvitedFriends(prev => new Set(prev).add(friendId))
    } catch (err) {
      console.error('Failed to invite friend:', err)
    }
  }

  const handleAcceptInvitation = async (invitationId: string) => {
    if (!invitationId) {
      console.error('Cannot accept invitation: invitationId is undefined')
      return
    }
    try {
      await acceptInvitation(invitationId)
    } catch (err) {
      console.error('Failed to accept invitation:', err)
    }
  }

  const handleDeclineInvitation = async (invitationId: string) => {
    if (!invitationId) {
      console.error('Cannot decline invitation: invitationId is undefined')
      return
    }
    try {
      await declineInvitation(invitationId)
    } catch (err) {
      console.error('Failed to decline invitation:', err)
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

  if (isLoading || isCheckingOnLoad) {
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
          disabled={isCheckingActiveSession || !!myLobby}
          sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
        >
          {isCheckingActiveSession ? 'Checking...' : myLobby ? 'Already in Lobby' : 'Play Now'}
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
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
            <Chip
              icon={<Group />}
              label={`${myLobby.currentPlayers}/${myLobby.maxPlayers} players`}
            />
            <Chip label={myLobby.status} color={myLobby.status === 'WAITING' ? 'warning' : 'success'} />
            <Chip
              icon={myLobby.visibility === 'PRIVATE' ? <Lock /> : <Public />}
              label={myLobby.visibility === 'PRIVATE' ? 'Private' : 'Public'}
              variant="outlined"
              size="small"
            />
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            {myLobby.createdBy === loggedInUser?.id && myLobby.status === 'WAITING' ? (
              <>
                <Button
                  variant="contained"
                  startIcon={<PlayArrow />}
                  onClick={() => handleStartGame(myLobby.id)}
                  disabled={myLobby.currentPlayers < myLobby.minPlayers}
                >
                  Start Game
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<PersonAdd />}
                  onClick={() => setInviteDialogOpen(true)}
                >
                  Invite Friend
                </Button>
              </>
            ) : isInOthersLobby && myLobby.status === 'WAITING' ? (
              <Button
                variant="outlined"
                color="error"
                startIcon={<ExitToApp />}
                onClick={() => handleLeaveLobby(myLobby.id)}
                disabled={isLeaving}
              >
                {isLeaving ? 'Leaving...' : 'Leave Lobby'}
              </Button>
            ) : null}
          </Box>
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

      {invitations.filter(inv => inv.invitationId && inv.status === 'PENDING').length > 0 && (
        <Paper sx={{ p: 3, mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Mail color="primary" />
            <Typography variant="h6">Pending Invitations</Typography>
          </Box>
          <List disablePadding>
            {invitations.filter(inv => inv.invitationId && inv.status === 'PENDING').map((invitation) => (
              <ListItem key={invitation.invitationId} divider sx={{ px: 0 }}>
                <ListItemText
                  primary={`Invitation to play ${invitation.gameName || 'game'}`}
                  secondary={`From: ${invitation.inviterName || invitation.inviterId.slice(0, 8) + '...'}`}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    color="success"
                    onClick={() => handleAcceptInvitation(invitation.invitationId)}
                    disabled={isAccepting || isDeclining}
                    title="Accept"
                  >
                    <Check />
                  </IconButton>
                  <IconButton
                    color="error"
                    onClick={() => handleDeclineInvitation(invitation.invitationId)}
                    disabled={isAccepting || isDeclining}
                    title="Decline"
                  >
                    <Close />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </Paper>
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
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {isMyLobby ? 'Your Lobby' : `Lobby by ${lobby.createdBy.slice(0, 8)}...`}
                        {lobby.visibility === 'PRIVATE' && (
                          <Chip icon={<Lock />} label="Private" size="small" variant="outlined" sx={{ height: 20 }} />
                        )}
                      </Box>
                    }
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

      <Dialog open={createDialogOpen} onClose={() => setCreateDialogOpen(false)} maxWidth="xs" fullWidth>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle>Create Lobby</DialogTitle>
          <DialogContent>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
              Create a lobby for {game?.title}. Choose visibility to control who can join.
            </Typography>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Visibility
            </Typography>
            <Controller
              name="visibility"
              control={createLobbyControl}
              render={({ field }) => (
                <ToggleButtonGroup {...field} exclusive fullWidth>
                  <ToggleButton value="PUBLIC">
                    <Public sx={{ mr: 1 }} /> Public
                  </ToggleButton>
                  <ToggleButton value="PRIVATE">
                    <Lock sx={{ mr: 1 }} /> Private
                  </ToggleButton>
                </ToggleButtonGroup>
              )}
            />
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
              Public lobbies are visible to everyone. Private lobbies are invite-only.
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

      <Dialog open={inviteDialogOpen} onClose={() => setInviteDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Invite Friend</DialogTitle>
        <DialogContent>
          {friendships.length > 0 ? (
            <List>
              {friendships.map((friendship) => {
                const isInvited = invitedFriends.has(friendship.friendId)
                return (
                  <ListItem key={friendship.id} divider>
                    <ListItemText
                      primary={friendship.friendUsername}
                      secondary={`${friendship.friendFirstName} ${friendship.friendLastName}`}
                    />
                    <ListItemSecondaryAction>
                      <Button
                        variant={isInvited ? 'contained' : 'outlined'}
                        size="small"
                        color={isInvited ? 'success' : 'primary'}
                        startIcon={isInvited ? <Check /> : <PersonAdd />}
                        onClick={() => handleInviteFriend(friendship.friendId)}
                        disabled={isInviting || isInvited}
                      >
                        {isInvited ? 'Invited' : isInviting ? 'Inviting...' : 'Invite'}
                      </Button>
                    </ListItemSecondaryAction>
                  </ListItem>
                )
              })}
            </List>
          ) : (
            <Typography color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
              No friends to invite. Add friends first!
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInviteDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}
