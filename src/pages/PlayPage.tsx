import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material'
import { ArrowBack, Refresh, SmartToy, Person, Psychology, EmojiEvents } from '@mui/icons-material'
import { useGameSession } from '../hooks/useGameSession'
import { useSecurity } from '../hooks/useSecurity'
import { createLobby } from '../services/lobbyService'
import { getUserAchievementsForGame } from '../services/achievementService'
import type { GameMode, AIDifficulty, PlayerSymbol } from '../model/GameSession'

type GameSetupForm = {
  mode: GameMode
  playerSymbol: PlayerSymbol
  aiDifficulty: AIDifficulty
}

export function PlayPage() {
  const navigate = useNavigate()
  const { gameId, lobbyId: urlLobbyId } = useParams<{ gameId: string; lobbyId: string }>()
  const [searchParams] = useSearchParams()
  const { loggedInUser, isAuthenticated } = useSecurity()
  const urlSessionId = searchParams.get('sessionId')
  const [sessionId, setSessionId] = useState<string | null>(urlSessionId)
  const [setupOpen, setSetupOpen] = useState(!urlSessionId)
  const [isStarting, setIsStarting] = useState(false)
  const [localPlayerSymbol, setLocalPlayerSymbol] = useState<PlayerSymbol>()
  const [localAiDifficulty, setLocalAiDifficulty] = useState<AIDifficulty>()
  const [gameOverModalOpen, setGameOverModalOpen] = useState(false)
  const initialAchievementCount = useRef<number | null>(null)
  const [newAchievements, setNewAchievements] = useState<number>(0)

  useEffect(() => {
    if (urlSessionId) {
      setSessionId(urlSessionId)
      setSetupOpen(false)
    }
  }, [urlSessionId])

  const {
    session,
    gameState,
    isLoading,
    error,
    createSession,
    isCreating,
    makeMove,
    isMoving,
  } = useGameSession(sessionId)

  useEffect(() => {
    // Show game over modal when gameStatus is terminal OR winner is set
    const isTerminal = gameState?.gameStatus && gameState.gameStatus !== 'ongoing'
    const hasWinner = gameState?.winner != null
    const isDraw = gameState?.gameStatus === 'draw'
    if (gameState && (isTerminal || hasWinner || isDraw)) {
      setGameOverModalOpen(true)
    }
  }, [gameState?.gameStatus, gameState?.winner])

  // Poll achievements for ~10 seconds after game ends to detect new unlocks
  useEffect(() => {
    if (!gameOverModalOpen || !loggedInUser?.id || !gameId) return

    const userId = loggedInUser.id
    const currentGameId = gameId
    let pollCount = 0
    const maxPolls = 5 // 5 polls * 2 seconds = 10 seconds

    const pollAchievements = async () => {
      try {
        const data = await getUserAchievementsForGame(userId, currentGameId)
        const currentCount = data.unlockedAchievements?.length || 0

        // Store initial count on first poll
        if (initialAchievementCount.current === null) {
          initialAchievementCount.current = currentCount
        } else if (currentCount > initialAchievementCount.current) {
          // New achievements unlocked
          setNewAchievements(currentCount - initialAchievementCount.current)
        }
      } catch (err) {
        console.error('Failed to poll achievements:', err)
      }
    }

    // Initial fetch
    pollAchievements()

    const intervalId = setInterval(() => {
      pollCount++
      if (pollCount >= maxPolls) {
        clearInterval(intervalId)
        return
      }
      pollAchievements()
    }, 2000)

    return () => clearInterval(intervalId)
  }, [gameOverModalOpen, loggedInUser?.id, gameId])

  const { control, watch, handleSubmit } = useForm<GameSetupForm>({
    defaultValues: {
      mode: 'pvai',
      playerSymbol: 'X',
      aiDifficulty: 'intermediate',
    },
  })

  const selectedMode = watch('mode')

  const onStartGame = async (data: GameSetupForm) => {
    if (!loggedInUser?.id || !gameId) return
    setIsStarting(true)
    try {
      let lobbyId = urlLobbyId
      if (!lobbyId) {
        const lobby = await createLobby(loggedInUser.id, {
          gameId,
        })
        lobbyId = lobby.id
      }
      const newSession = await createSession({
        lobbyId,
        gameId,
        participants: [loggedInUser.id],
        mode: data.mode,
        playerSymbol: data.playerSymbol,
        aiDifficulty: data.mode === 'pvai' ? data.aiDifficulty : undefined,
      })
      setLocalPlayerSymbol(data.playerSymbol)
      setLocalAiDifficulty(data.mode === 'pvai' ? data.aiDifficulty : undefined)
      setSessionId(newSession.id)
      setSetupOpen(false)
    } catch (err) {
      console.error('Failed to start game:', err)
    } finally {
      setIsStarting(false)
    }
  }

  const handleCellClick = async (row: number, col: number) => {
    if (!loggedInUser?.id || !sessionId || isMoving) return
    if (!gameState?.board) return // Guard against undefined gameState

    // Check if game is over
    const gameOver = (gameState?.gameStatus != null && gameState.gameStatus !== 'ongoing') || gameState?.winner != null
    if (gameOver) return

    // Check if it's my turn
    const mySymbol = getPlayerSymbol()
    if (gameState?.currentTurn !== mySymbol) return

    // Check if cell is empty
    const cell = gameState.board[row]?.[col]
    if (cell !== null && cell !== '' && cell !== undefined) return

    try {
      // API expects 1-indexed positions (1-3), but board array is 0-indexed (0-2)
      await makeMove({ playerId: loggedInUser.id, move: { row: row + 1, col: col + 1 } })
    } catch (err) {
      console.error('Failed to make move:', err)
    }
  }

  // Determine player symbol:
  // - For PvP: first participant is X, second is O
  // - For AI/ML: use the selected symbol from session or local state
  const getPlayerSymbol = (): PlayerSymbol | undefined => {
    if (localPlayerSymbol) return localPlayerSymbol

    // For PvP lobby games, determine symbol by position in participants array
    if (session?.gameMode === 'pvp' && session.participants && loggedInUser?.id) {
      const playerIndex = session.participants.indexOf(loggedInUser.id)
      if (playerIndex === 0) return 'X'
      if (playerIndex === 1) return 'O'
    }

    return gameState?.playerSymbol as PlayerSymbol | undefined || session?.playerSymbol
  }

  if (!isAuthenticated()) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Please login to play</Alert>
        <Button onClick={() => navigate('/games')} sx={{ mt: 2 }} startIcon={<ArrowBack />}>
          Back to Games
        </Button>
      </Container>
    )
  }

  // Only show waiting screen for PvP games that are waiting for players
  // AI games can start immediately even with WAITING status
  const isAiGame = session?.gameMode === 'pvai' || session?.gameMode === 'pvml'
  if (session?.status === 'WAITING' && !isAiGame) {
    return (
      <Container maxWidth="sm" sx={{ py: 4 }}>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <CircularProgress size={60} sx={{ mb: 3 }} />
          <Typography variant="h5" gutterBottom>
            Waiting for Players...
          </Typography>
          <Typography color="text.secondary">
            Waiting for other players to join
          </Typography>
        </Paper>
      </Container>
    )
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">Error: {error.message}</Alert>
        <Button onClick={() => navigate(`/lobby/${gameId}`)} sx={{ mt: 2 }} startIcon={<ArrowBack />}>
          Back to Lobby
        </Button>
      </Container>
    )
  }

  const board = gameState?.board || [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ]

  const playerSymbol = getPlayerSymbol()
  const aiDifficulty = localAiDifficulty || gameState?.aiDifficulty || session?.aiDifficulty

  const isGameOver = (gameState?.gameStatus != null && gameState.gameStatus !== 'ongoing') || gameState?.winner != null
  const isDraw = gameState?.gameStatus === 'draw'
  const playerWon = !isDraw && gameState?.winner === playerSymbol
  const isMyTurn = gameState?.currentTurn === playerSymbol

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Button onClick={() => navigate(`/lobby/${gameId}`)} sx={{ mb: 3 }} startIcon={<ArrowBack />}>
        Back to Lobby
      </Button>

      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Tic Tac Toe
        </Typography>

        {session && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Mode: {session.gameMode?.toUpperCase() ?? 'N/A'}
              {playerSymbol && ` | You are: ${playerSymbol}`}
              {aiDifficulty && ` | AI: ${aiDifficulty}`}
            </Typography>
          </Box>
        )}

        {isLoading && !gameState ? (
          <CircularProgress />
        ) : (
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {isGameOver ? 'Game Over' : isMyTurn ? 'Your turn' : "Opponent's turn"}
          </Typography>
        )}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 1,
            maxWidth: 300,
            mx: 'auto',
            mb: 3,
          }}
        >
          {board.map((row, rowIndex) =>
            row.map((cell, colIndex) => {
              const isEmpty = !cell || cell === '' || cell === null
              const canClick = isEmpty && !isGameOver && isMyTurn
              return (
                <Box
                  key={`${rowIndex}-${colIndex}`}
                  onClick={() => handleCellClick(rowIndex, colIndex)}
                  sx={{
                    width: 90,
                    height: 90,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'grey.100',
                    borderRadius: 2,
                    border: '2px solid transparent',
                    cursor: canClick ? 'pointer' : 'default',
                    transition: 'all 0.2s',
                    '&:hover': canClick ? {
                      bgcolor: 'grey.200',
                      transform: 'scale(1.05)',
                      borderColor: playerSymbol === 'X' ? 'primary.main' : 'error.main',
                      boxShadow: 3,
                    } : {},
                    fontSize: '2.5rem',
                    fontWeight: 'bold',
                    color: cell === 'X' ? 'primary.main' : 'error.main',
                  }}
                >
                  {cell}
                </Box>
              )
            })
          )}
        </Box>

        {isMoving && <CircularProgress size={24} sx={{ mb: 2 }} />}
      </Paper>

      <Dialog open={setupOpen && !sessionId} maxWidth="xs" fullWidth>
        <form onSubmit={handleSubmit(onStartGame)}>
          <DialogTitle>Game Setup</DialogTitle>
          <DialogContent>
            <Typography variant="subtitle2" sx={{ mb: 1, mt: 1 }}>
              Game Mode
            </Typography>
            <Controller
              name="mode"
              control={control}
              render={({ field }) => (
                <ToggleButtonGroup
                  {...field}
                  exclusive
                  fullWidth
                  sx={{ mb: 3 }}
                >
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
              control={control}
              render={({ field }) => (
                <ToggleButtonGroup
                  {...field}
                  exclusive
                  fullWidth
                  sx={{ mb: 3 }}
                >
                  <ToggleButton value="X">X (First)</ToggleButton>
                  <ToggleButton value="O">O (Second)</ToggleButton>
                </ToggleButtonGroup>
              )}
            />

            {selectedMode === 'pvai' && (
              <Controller
                name="aiDifficulty"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth>
                    <InputLabel>AI Difficulty</InputLabel>
                    <Select {...field} label="AI Difficulty">
                      <MenuItem value="random">Random</MenuItem>
                      <MenuItem value="beginner">Beginner</MenuItem>
                      <MenuItem value="intermediate">Intermediate</MenuItem>
                      <MenuItem value="advanced">Advanced</MenuItem>
                      <MenuItem value="expert">Expert</MenuItem>
                    </Select>
                  </FormControl>
                )}
              />
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => navigate(`/games/${gameId}`)}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={isStarting || isCreating}>
              {isStarting || isCreating ? 'Starting...' : 'Start Game'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <Dialog open={gameOverModalOpen} onClose={() => setGameOverModalOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
          Game Over
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'center', pt: 2 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h5" gutterBottom fontWeight="bold">
              {playerWon ? 'You Win!' : isDraw ? "It's a Draw!" : 'You Lose!'}
            </Typography>
            {!isDraw && gameState?.winner && (
              <Typography color="text.secondary">
                {gameState.winner} wins
              </Typography>
            )}
          </Box>
          {newAchievements > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, color: 'warning.main' }}>
              <EmojiEvents />
              <Typography variant="body1" fontWeight="medium">
                {newAchievements} new achievement{newAchievements > 1 ? 's' : ''} unlocked!
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 1 }}>
          <Button
            variant="outlined"
            onClick={() => {
              setGameOverModalOpen(false)
              navigate(`/games/${gameId}`)
            }}
          >
            Back to Game
          </Button>
          <Button
            variant="contained"
            startIcon={<Refresh />}
            onClick={() => {
              setGameOverModalOpen(false)
              setSessionId(null)
              setSetupOpen(true)
              setNewAchievements(0)
              initialAchievementCount.current = null
            }}
          >
            Play Again
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}
