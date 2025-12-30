import { useNavigate, useParams } from 'react-router-dom'
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Chip,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material'
import {
  ArrowBack,
  PlayArrow,
  SmartToy as AiIcon,
  EmojiEvents,
  Lock,
} from '@mui/icons-material'
import { useGameDetails } from '../../hooks/useGameDetails'
import { useUserAchievements } from '../../hooks/useUserAchievements'
import { useSecurity } from '../../hooks/useSecurity'

export function GameDetailsPage() {
  const navigate = useNavigate()
  const { gameId } = useParams<{ gameId: string }>()
  const { game, isLoading, error, refetch } = useGameDetails(gameId || '')
  const { loggedInUser, isAuthenticated } = useSecurity()
  const { unlockedAchievements, lockedAchievements, isLoading: achievementsLoading } = useUserAchievements(
    loggedInUser?.id || '',
    gameId || ''
  )
  const allAchievements = [...unlockedAchievements, ...lockedAchievements]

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
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => refetch()}>
              Retry
            </Button>
          }
        >
          Error loading game: {error.message}
        </Alert>
        <Button onClick={() => navigate('/games')} sx={{ mt: 2 }} startIcon={<ArrowBack />}>
          Back to Games
        </Button>
      </Container>
    )
  }

  if (!game) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Game not found</Alert>
        <Button onClick={() => navigate('/games')} sx={{ mt: 2 }} startIcon={<ArrowBack />}>
          Back to Games
        </Button>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button onClick={() => navigate('/games')} sx={{ mb: 3 }} startIcon={<ArrowBack />}>
        Back to Games
      </Button>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
          {game.title}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, mb: 3, flexWrap: 'wrap' }}>
          <Chip label={`${game.numberOfPlayers} players`} />
          <Chip label={game.gameType} variant="outlined" />
          {game.hasAi && <Chip icon={<AiIcon />} label="AI Available" color="primary" />}
        </Box>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          {game.description}
        </Typography>

        {game.hasAi && game.aiLevels && game.aiLevels.length > 0 && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              AI Difficulty Levels
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {game.aiLevels.map((level) => (
                <Chip key={level} label={level} size="small" variant="outlined" />
              ))}
            </Box>
          </Box>
        )}

        {isAuthenticated() && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Your Achievements
            </Typography>
            {achievementsLoading ? (
              <CircularProgress size={24} />
            ) : allAchievements.length > 0 ? (
              <List>
                {allAchievements.map((achievement) => (
                  <ListItem key={achievement.id}>
                    <ListItemIcon>
                      {achievement.unlockedAt ? (
                        <EmojiEvents color="warning" />
                      ) : (
                        <Lock color="disabled" />
                      )}
                    </ListItemIcon>
                    <ListItemText
                      primary={achievement.name}
                      secondary={achievement.description}
                      sx={{ opacity: achievement.unlockedAt ? 1 : 0.5 }}
                    />
                    {achievement.unlockedAt && (
                      <Chip
                        label="Unlocked"
                        size="small"
                        color="success"
                        variant="outlined"
                      />
                    )}
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography color="text.secondary">
                No achievements available for this game
              </Typography>
            )}
          </Box>
        )}

        <Button
          variant="contained"
          size="large"
          startIcon={<PlayArrow />}
          onClick={() => {
            // TicTacToe is internal (lobby), Chess is external (direct redirect)
            const isInternalGame = game.title.toLowerCase().includes('tictactoe')
            if (!isInternalGame && game.frontendUrl) {
              window.location.href = game.frontendUrl
            } else {
              navigate(`/lobby/${game.id}`)
            }
          }}
        >
          Play Now
        </Button>
      </Paper>
    </Container>
  )
}
