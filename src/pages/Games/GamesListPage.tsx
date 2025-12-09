/**
 * GamesListPage - Landing page displaying all available games
 * Features: Game grid with cards, loading states, error handling
 */

// External libraries
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Chip,
  Button,
} from '@mui/material';

// Internal hooks
import { useGames } from '../../hooks/useGames';

// Types/Models
import { Game } from '../../model/Game';

function GamesListPage() {
  const navigate = useNavigate();
  const { data: games, isLoading, error, refetch } = useGames();

  const handleGameClick = (gameId: number) => {
    navigate(`/games/${gameId}`);
  };

  const handlePlayNow = (gameId: number) => {
    navigate(`/play/${gameId}`);
  };

  // Loading state
  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '80vh',
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  // Error state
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
          Error loading games: {error.message}
        </Alert>
      </Container>
    );
  }

  // Empty state
  if (!games || games.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="info">
          No games available at the moment. Check back later!
        </Alert>
      </Container>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ textAlign: 'center', maxWidth: '800px', mx: 'auto' }}>
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                fontWeight: 800,
                mb: 2,
                textShadow: '0 2px 10px rgba(0,0,0,0.2)',
              }}
            >
              Welcome to Bandit Games
            </Typography>
            <Typography
              variant="h5"
              sx={{
                mb: 4,
                opacity: 0.95,
                fontWeight: 400,
                fontSize: { xs: '1.1rem', md: '1.3rem' },
              }}
            >
              Discover and play {games.length} exciting multi-armed bandit games
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Chip
                label={`${games.length} Games Available`}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  backdropFilter: 'blur(10px)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  px: 1,
                }}
              />
              <Chip
                label="Play Now"
                sx={{
                  bgcolor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  backdropFilter: 'blur(10px)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  px: 1,
                }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Games Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Section Header */}
        <Box sx={{ mb: 5 }}>
          <Typography
            variant="h4"
            component="h2"
            gutterBottom
            fontWeight="bold"
            sx={{ color: 'text.primary' }}
          >
            Browse All Games
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Click on any game to learn more or start playing right away
          </Typography>
        </Box>

      {/* Games Grid */}
      <Grid container spacing={3}>
        {games.map((game: Game) => (
          <Grid item xs={12} sm={6} md={4} key={game.id}>
            <Card
              onClick={() => handleGameClick(game.id)}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 20px 40px -12px rgba(99, 102, 241, 0.3)',
                  borderColor: 'primary.main',
                  '& .game-image': {
                    transform: 'scale(1.05)',
                  },
                },
              }}
            >
              {/* Game Image */}
              <CardMedia
                component="img"
                height="200"
                image={game.imageUrl || 'https://via.placeholder.com/400x200?text=Game+Image'}
                alt={game.name}
                className="game-image"
                sx={{
                  objectFit: 'cover',
                  transition: 'transform 0.3s ease-in-out',
                }}
              />

              {/* Game Info */}
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h5" component="h2" gutterBottom fontWeight="bold">
                  {game.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 2,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                  }}
                >
                  {game.description}
                </Typography>

                {/* Game Details */}
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                  {game.difficulty && (
                    <Chip
                      label={game.difficulty}
                      size="small"
                      color={
                        game.difficulty === 'EASY'
                          ? 'success'
                          : game.difficulty === 'MEDIUM'
                          ? 'warning'
                          : 'error'
                      }
                    />
                  )}
                  <Chip
                    label={`${game.minPlayers}-${game.maxPlayers} Players`}
                    size="small"
                    variant="outlined"
                  />
                  {game.category && (
                    <Chip label={game.category} size="small" variant="outlined" />
                  )}
                </Box>

                {/* Tags */}
                {game.tags && game.tags.length > 0 && (
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                    {game.tags.slice(0, 3).map((tag, index) => (
                      <Chip
                        key={index}
                        label={tag}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: '0.7rem' }}
                      />
                    ))}
                  </Box>
                )}
              </CardContent>

              {/* Action Button */}
              <Box sx={{ p: 2, pt: 0 }}>
                <Button 
                  variant="contained" 
                  fullWidth 
                  color="primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayNow(game.id);
                  }}
                  sx={{
                    py: 1.5,
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    fontWeight: 600,
                    fontSize: '1rem',
                    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                      boxShadow: '0 6px 16px rgba(99, 102, 241, 0.4)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Play Now
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
      </Container>
    </>
  );
}

export { GamesListPage };
