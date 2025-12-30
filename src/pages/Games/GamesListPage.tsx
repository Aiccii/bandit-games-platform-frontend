import { useNavigate } from 'react-router-dom'
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  CircularProgress,
  Alert,
  TextField,
  InputAdornment,
  Chip,
} from '@mui/material'
import { Search as SearchIcon, SportsEsports as GameIcon, SmartToy as AiIcon, PlayArrow } from '@mui/icons-material'
import { useGames } from '../../hooks/useGames'

export function GamesListPage() {
  const navigate = useNavigate()
  const { data: games, isLoading, error, searchTerm, setSearchTerm } = useGames()

  return (
    <>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: -100,
            right: -100,
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.1)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: -50,
            left: -50,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ textAlign: 'center', maxWidth: 800, mx: 'auto' }}>
            <Typography
              variant="h2"
              component="h1"
              fontWeight="bold"
              sx={{ mb: 2, fontSize: { xs: '2.5rem', md: '3.5rem' } }}
            >
              Welcome to Bandit Games
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, fontWeight: 400 }}>
              Play classic games with friends or challenge our AI opponents
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<PlayArrow />}
              onClick={() => document.getElementById('games-section')?.scrollIntoView({ behavior: 'smooth' })}
              sx={{
                bgcolor: 'white',
                color: 'primary.main',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
              }}
            >
              Start Playing
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }} id="games-section">
        {isLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={60} />
          </Box>
        ) : error ? (
          <Alert severity="error">Error loading games: {error.message}</Alert>
        ) : (
          <>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h4" component="h2" gutterBottom fontWeight="bold">
                Available Games
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                <TextField
                  placeholder="Search games..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ width: 300 }}
                  size="small"
                />
                <Typography variant="body2" color="text.secondary">
                  {games?.length || 0} games available
                </Typography>
              </Box>
            </Box>

            {games && games.length > 0 ? (
              <Grid container spacing={3}>
                {games.map((game) => (
                  <Grid item xs={12} sm={6} md={4} key={game.id}>
                    <Card
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 },
                      }}
                    >
                      <Box
                        sx={{
                          height: 140,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                          color: 'white',
                        }}
                      >
                        <GameIcon sx={{ fontSize: 48 }} />
                      </Box>
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" component="h3" gutterBottom>
                          {game.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            mb: 1,
                          }}
                        >
                          {game.description}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          <Chip label={`${game.numberOfPlayers} players`} size="small" />
                          <Chip label={game.gameType} size="small" variant="outlined" />
                          {game.hasAi && <Chip icon={<AiIcon />} label="AI" size="small" color="primary" />}
                        </Box>
                      </CardContent>
                      <CardActions>
                        <Button size="small" onClick={() => navigate(`/games/${game.id}`)}>
                          Details
                        </Button>
                        <Button
                          size="small"
                          variant="contained"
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
                          Play
                        </Button>
                      </CardActions>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <GameIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No games found
                </Typography>
              </Box>
            )}
          </>
        )}
      </Container>
    </>
  )
}
