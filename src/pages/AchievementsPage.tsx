import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  CircularProgress,
  Alert,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material'
import {
  EmojiEvents,
  Lock,
  CheckCircle,
  ArrowBack,
  WorkspacePremium,
  TrendingUp,
  SmartToy,
  Speed,
  Stars,
} from '@mui/icons-material'
import { useSecurity } from '../hooks/useSecurity'
import { useUserAchievements } from '../hooks/useUserAchievements'
import { useGames } from '../hooks/useGames'
import type { Achievement } from '../model/Achievement'

// Icon mapping for achievements based on name patterns
const getAchievementIcon = (name: string) => {
  const lowerName = name.toLowerCase()
  if (lowerName.includes('first') || lowerName.includes('victory')) return <WorkspacePremium />
  if (lowerName.includes('streak') || lowerName.includes('winning')) return <TrendingUp />
  if (lowerName.includes('master') || lowerName.includes('50')) return <EmojiEvents />
  if (lowerName.includes('ai') || lowerName.includes('slayer')) return <SmartToy />
  if (lowerName.includes('quick') || lowerName.includes('fast')) return <Speed />
  return <Stars />
}

// Color mapping for achievement icons
const getAchievementColor = (name: string, unlocked: boolean) => {
  if (!unlocked) return '#94a3b8'
  const lowerName = name.toLowerCase()
  if (lowerName.includes('first') || lowerName.includes('victory')) return '#22c55e'
  if (lowerName.includes('streak') || lowerName.includes('winning')) return '#f59e0b'
  if (lowerName.includes('master') || lowerName.includes('50')) return '#8b5cf6'
  if (lowerName.includes('ai') || lowerName.includes('slayer')) return '#ef4444'
  if (lowerName.includes('quick') || lowerName.includes('fast')) return '#0ea5e9'
  return '#6366f1'
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

type AchievementCardProps = {
  achievement: Achievement
  unlocked: boolean
}

const AchievementCard = ({ achievement, unlocked }: AchievementCardProps) => {
  const iconColor = getAchievementColor(achievement.name, unlocked)

  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        border: '1px solid',
        borderColor: unlocked ? 'divider' : '#e2e8f0',
        borderRadius: 3,
        bgcolor: unlocked ? 'white' : '#f8fafc',
        opacity: unlocked ? 1 : 0.7,
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          borderColor: unlocked ? '#6366f1' : '#cbd5e1',
          transform: unlocked ? 'translateY(-2px)' : 'none',
          boxShadow: unlocked ? '0 4px 20px rgba(99, 102, 241, 0.15)' : 'none',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              bgcolor: unlocked ? `${iconColor}15` : '#f1f5f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {unlocked ? (
              <Box sx={{ color: iconColor }}>{getAchievementIcon(achievement.name)}</Box>
            ) : (
              <Lock sx={{ color: '#94a3b8' }} />
            )}
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 700,
                  color: unlocked ? '#1e293b' : '#64748b',
                }}
              >
                {achievement.name}
              </Typography>
              {unlocked && <CheckCircle sx={{ fontSize: 18, color: '#22c55e' }} />}
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: unlocked ? '#475569' : '#94a3b8',
                mb: 1,
              }}
            >
              {achievement.description}
            </Typography>
            {unlocked && achievement.unlockedAt && (
              <Typography variant="caption" sx={{ color: '#22c55e', fontWeight: 600 }}>
                Unlocked {formatDate(achievement.unlockedAt)}
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

export function AchievementsPage() {
  const navigate = useNavigate()
  const { loggedInUser, isAuthenticated } = useSecurity()
  const { data: games, isLoading: gamesLoading } = useGames()
  const [selectedGameId, setSelectedGameId] = useState<string>('')

  const {
    unlockedAchievements,
    lockedAchievements,
    progressPercentage,
    isLoading: achievementsLoading,
    error,
  } = useUserAchievements(loggedInUser?.id || '', selectedGameId)

  const totalAchievements = unlockedAchievements.length + lockedAchievements.length
  const unlockedCount = unlockedAchievements.length

  // Auto-select first game when games load
  if (games && games.length > 0 && !selectedGameId) {
    setSelectedGameId(games[0].id)
  }

  if (!isAuthenticated()) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Please login to view your achievements</Alert>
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
            My Achievements
          </Typography>
          <Typography
            variant="h6"
            sx={{
              opacity: 0.9,
              fontWeight: 400,
            }}
          >
            Track your progress and unlock achievements across all games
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
          <Alert severity="info">Please select a game to view achievements</Alert>
        ) : achievementsLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">Error loading achievements. Please try again later.</Alert>
        ) : (
          <>
            {/* Progress Section */}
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
                    <EmojiEvents sx={{ color: 'white', fontSize: 32 }} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b', mb: 0.5 }}>
                      Achievement Progress
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {unlockedCount} of {totalAchievements} achievements unlocked
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: '#6366f1' }}>
                      {Math.round(progressPercentage)}%
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Complete
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={progressPercentage}
                  sx={{
                    height: 12,
                    borderRadius: 6,
                    bgcolor: '#e2e8f0',
                    '& .MuiLinearProgress-bar': {
                      background: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)',
                      borderRadius: 6,
                    },
                  }}
                />
              </CardContent>
            </Card>

            {/* Unlocked Achievements */}
            {unlockedAchievements.length > 0 && (
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <CheckCircle sx={{ color: '#22c55e', fontSize: 28 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    Unlocked ({unlockedAchievements.length})
                  </Typography>
                </Box>
                <Grid container spacing={3}>
                  {unlockedAchievements.map((achievement) => (
                    <Grid item xs={12} md={6} key={achievement.id}>
                      <AchievementCard achievement={achievement} unlocked />
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}

            {/* Locked Achievements */}
            {lockedAchievements.length > 0 && (
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <Lock sx={{ color: '#94a3b8', fontSize: 28 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#64748b' }}>
                    Locked ({lockedAchievements.length})
                  </Typography>
                </Box>
                <Grid container spacing={3}>
                  {lockedAchievements.map((achievement) => (
                    <Grid item xs={12} md={6} key={achievement.id}>
                      <AchievementCard achievement={achievement} unlocked={false} />
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}

            {/* Empty State */}
            {totalAchievements === 0 && (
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
                <EmojiEvents sx={{ fontSize: 64, color: '#cbd5e1', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No achievements available for this game yet
                </Typography>
              </Card>
            )}
          </>
        )}
      </Container>
    </Box>
  )
}
