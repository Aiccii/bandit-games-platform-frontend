import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Alert,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tabs,
  Tab,
  LinearProgress,
} from '@mui/material'
import {
  ArrowBack,
  EmojiEvents,
  Close,
  Remove,
  SportsEsports,
  People,
  SmartToy,
  Psychology,
  TrendingUp,
} from '@mui/icons-material'
import { useSecurity } from '../hooks/useSecurity'
import { usePlayerStats } from '../hooks/usePlayerStats'
import { useGames } from '../hooks/useGames'
import type { GameMode } from '../model/PlayerStats'

const getWinRateColor = (winRate: number) => {
  if (winRate >= 67) return '#22c55e'
  if (winRate >= 34) return '#f59e0b'
  return '#ef4444'
}

const getWinRateBgColor = (winRate: number) => {
  if (winRate >= 67) return '#dcfce7'
  if (winRate >= 34) return '#fef3c7'
  return '#fee2e2'
}

const gameModeLabels: Record<string, string> = {
  all: 'Overall',
  pvp: 'vs Player',
  pvai: 'vs AI',
  pvml: 'vs ML',
}

export function StatsPage() {
  const navigate = useNavigate()
  const { loggedInUser, isAuthenticated } = useSecurity()
  const { data: games, isLoading: gamesLoading } = useGames()
  const [selectedGameId, setSelectedGameId] = useState<string>('')
  const [selectedMode, setSelectedMode] = useState<string>('all')

  // Find the selected game to check if it's external (Chess) or internal (TicTacToe)
  const selectedGame = games?.find((g) => g.id === selectedGameId)
  const isInternalGame = selectedGame?.title.toLowerCase().includes('tictactoe')
  const isExternalGame = !isInternalGame && !!selectedGame?.frontendUrl

  // For external games (Chess), force PvP mode
  const effectiveMode = isExternalGame ? 'pvp' : selectedMode
  const gameMode = effectiveMode === 'all' ? undefined : (effectiveMode as GameMode)

  const {
    stats,
    isLoading: statsLoading,
    error,
  } = usePlayerStats(loggedInUser?.id || '', selectedGameId, gameMode)

  // Auto-select first game when games load
  useEffect(() => {
    if (games && games.length > 0 && !selectedGameId) {
      setSelectedGameId(games[0].id)
    }
  }, [games, selectedGameId])

  if (!isAuthenticated()) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Please login to view your statistics</Alert>
        <Button onClick={() => navigate('/games')} sx={{ mt: 2 }} startIcon={<ArrowBack />}>
          Back to Games
        </Button>
      </Container>
    )
  }

  if (gamesLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress size={60} />
      </Box>
    )
  }

  const winRateColor = stats ? getWinRateColor(stats.winRate) : '#94a3b8'
  const winRateBgColor = stats ? getWinRateBgColor(stats.winRate) : '#f1f5f9'

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
          color: 'white',
          py: { xs: 6, md: 8 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Button
            onClick={() => navigate('/games')}
            startIcon={<ArrowBack />}
            sx={{
              color: 'rgba(255,255,255,0.8)',
              mb: 2,
              '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
            }}
          >
            Back to Games
          </Button>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              mb: 2,
            }}
          >
            My Statistics
          </Typography>
          <Typography
            variant="h6"
            sx={{
              opacity: 0.9,
              fontWeight: 400,
            }}
          >
            Track your performance across all games and modes
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Game Selector */}
        <Box sx={{ mb: 4 }}>
          <FormControl fullWidth sx={{ maxWidth: 300 }}>
            <InputLabel>Select Game</InputLabel>
            <Select
              value={selectedGameId}
              label="Select Game"
              onChange={(e) => setSelectedGameId(e.target.value)}
            >
              {games?.map((game) => (
                <MenuItem key={game.id} value={game.id}>
                  {game.title}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {!selectedGameId ? (
          <Alert severity="info">Please select a game to view statistics</Alert>
        ) : (
          <>
            {/* Game Mode Tabs - Only show for internal games (TicTacToe) */}
            {!isExternalGame && (
              <Box sx={{ mb: 4 }}>
                <Tabs
                  value={selectedMode}
                  onChange={(_, newValue) => setSelectedMode(newValue)}
                  sx={{
                    '& .MuiTab-root': {
                      fontWeight: 600,
                      textTransform: 'none',
                      minHeight: 48,
                    },
                    '& .Mui-selected': {
                      color: '#6366f1',
                    },
                    '& .MuiTabs-indicator': {
                      backgroundColor: '#6366f1',
                    },
                  }}
                >
                  <Tab icon={<SportsEsports />} iconPosition="start" label="Overall" value="all" />
                  <Tab icon={<People />} iconPosition="start" label="vs Player" value="pvp" />
                  <Tab icon={<SmartToy />} iconPosition="start" label="vs AI" value="pvai" />
                  <Tab icon={<Psychology />} iconPosition="start" label="vs ML" value="pvml" />
                </Tabs>
              </Box>
            )}

            {statsLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress />
              </Box>
            ) : error ? (
              <Alert severity="error">Error loading statistics. Please try again later.</Alert>
            ) : stats && stats.gamesPlayed > 0 ? (
              <>
                {/* Win Rate Card */}
                <Card
                  elevation={0}
                  sx={{
                    mb: 4,
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 3,
                    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                      <Box
                        sx={{
                          width: 64,
                          height: 64,
                          borderRadius: 2,
                          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <TrendingUp sx={{ color: 'white', fontSize: 32 }} />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b', mb: 0.5 }}>
                          {isExternalGame ? 'PvP' : gameModeLabels[selectedMode]} Performance
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                          {stats.gamesPlayed} games played
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          textAlign: 'center',
                          px: 3,
                          py: 2,
                          borderRadius: 2,
                          bgcolor: winRateBgColor,
                        }}
                      >
                        <Typography variant="h3" sx={{ fontWeight: 800, color: winRateColor }}>
                          {Math.round(stats.winRate)}%
                        </Typography>
                        <Typography variant="caption" sx={{ color: winRateColor, fontWeight: 600 }}>
                          Win Rate
                        </Typography>
                      </Box>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={stats.winRate}
                      sx={{
                        height: 12,
                        borderRadius: 6,
                        bgcolor: '#e2e8f0',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: winRateColor,
                          borderRadius: 6,
                        },
                      }}
                    />
                  </CardContent>
                </Card>

                {/* Stats Grid */}
                <Grid container spacing={3}>
                  {/* Wins */}
                  <Grid item xs={12} md={4}>
                    <Card
                      elevation={0}
                      sx={{
                        height: '100%',
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 3,
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                          borderColor: '#22c55e',
                          boxShadow: '0 4px 20px rgba(34, 197, 94, 0.15)',
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3, textAlign: 'center' }}>
                        <Box
                          sx={{
                            width: 56,
                            height: 56,
                            borderRadius: 2,
                            bgcolor: '#dcfce7',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 2,
                          }}
                        >
                          <EmojiEvents sx={{ color: '#22c55e', fontSize: 28 }} />
                        </Box>
                        <Typography variant="h3" sx={{ fontWeight: 800, color: '#22c55e', mb: 0.5 }}>
                          {stats.wins}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, color: '#166534' }}>
                          Wins
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>

                  {/* Losses */}
                  <Grid item xs={12} md={4}>
                    <Card
                      elevation={0}
                      sx={{
                        height: '100%',
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 3,
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                          borderColor: '#ef4444',
                          boxShadow: '0 4px 20px rgba(239, 68, 68, 0.15)',
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3, textAlign: 'center' }}>
                        <Box
                          sx={{
                            width: 56,
                            height: 56,
                            borderRadius: 2,
                            bgcolor: '#fee2e2',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 2,
                          }}
                        >
                          <Close sx={{ color: '#ef4444', fontSize: 28 }} />
                        </Box>
                        <Typography variant="h3" sx={{ fontWeight: 800, color: '#ef4444', mb: 0.5 }}>
                          {stats.losses}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, color: '#991b1b' }}>
                          Losses
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>

                  {/* Draws */}
                  <Grid item xs={12} md={4}>
                    <Card
                      elevation={0}
                      sx={{
                        height: '100%',
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 3,
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                          borderColor: '#f59e0b',
                          boxShadow: '0 4px 20px rgba(245, 158, 11, 0.15)',
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3, textAlign: 'center' }}>
                        <Box
                          sx={{
                            width: 56,
                            height: 56,
                            borderRadius: 2,
                            bgcolor: '#fef3c7',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 2,
                          }}
                        >
                          <Remove sx={{ color: '#f59e0b', fontSize: 28 }} />
                        </Box>
                        <Typography variant="h3" sx={{ fontWeight: 800, color: '#f59e0b', mb: 0.5 }}>
                          {stats.draws}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600, color: '#92400e' }}>
                          Draws
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </>
            ) : (
              /* Empty State */
              <Card
                elevation={0}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  textAlign: 'center',
                  py: 8,
                }}
              >
                <SportsEsports sx={{ fontSize: 64, color: '#cbd5e1', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                  No games played yet
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Play your first game to start tracking your statistics!
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => navigate('/games')}
                  sx={{
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                    },
                  }}
                >
                  Browse Games
                </Button>
              </Card>
            )}
          </>
        )}
      </Container>
    </Box>
  )
}
