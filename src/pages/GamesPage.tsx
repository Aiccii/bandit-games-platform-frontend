import { Box, Typography, Container, Grid, Card, CardContent, CardMedia, CardActions, Button } from '@mui/material'
import { useNavigate } from 'react-router'

const games = [
  {
    id: 'tictactoe',
    title: 'Tic Tac Toe',
    description: 'The classic game of X\'s and O\'s. Simple yet strategic!',
    image: '❌⭕',
    players: '2 players',
    duration: '5-10 min',
  },
  // Add more games here as they become available
]

export function GamesPage() {
  const navigate = useNavigate()

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight={600}>
        Games Library
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Choose a game to play against AI or challenge your friends.
      </Typography>

      <Grid container spacing={3}>
        {games.map((game) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={game.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia
                sx={{
                  height: 140,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'primary.light',
                  fontSize: 64,
                }}
              >
                {game.image}
              </CardMedia>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom fontWeight={600}>
                  {game.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {game.description}
                </Typography>
                <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                  <Typography variant="caption" sx={{ bgcolor: 'grey.200', px: 1, py: 0.5, borderRadius: 1 }}>
                    {game.players}
                  </Typography>
                  <Typography variant="caption" sx={{ bgcolor: 'grey.200', px: 1, py: 0.5, borderRadius: 1 }}>
                    {game.duration}
                  </Typography>
                </Box>
              </CardContent>
              <CardActions>
                <Button size="small" variant="contained" onClick={() => navigate(`/games/${game.id}`)}>
                  Play Now
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}
