/**
 * GamesListPage - Landing page displaying all available games
 * Features: Game grid with cards, loading states, error handling
 */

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
import { useGames } from '../../hooks/useGames';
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
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
          Available Games
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Choose from {games.length} exciting games to play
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
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 6,
                  cursor: 'pointer',
                },
              }}
            >
              {/* Game Image */}
              <CardMedia
                component="img"
                height="200"
                image={game.imageUrl || 'https://via.placeholder.com/400x200?text=Game+Image'}
                alt={game.name}
                sx={{ objectFit: 'cover' }}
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
                >
                  Play Now
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default GamesListPage;
