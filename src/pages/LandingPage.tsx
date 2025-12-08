import { Box, Typography, Button, Container, Grid, Card, CardContent, CardActions } from '@mui/material'
import SportsEsportsIcon from '@mui/icons-material/SportsEsports'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import GroupsIcon from '@mui/icons-material/Groups'
import { useNavigate } from 'react-router'

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          py: 8,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <SportsEsportsIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h2" component="h1" gutterBottom fontWeight={700}>
            Bandit Games
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
            Your Ultimate Board Game Platform
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{ bgcolor: 'white', color: 'primary.main', '&:hover': { bgcolor: 'grey.100' } }}
            onClick={() => navigate('/games')}
          >
            Browse Games
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" textAlign="center" gutterBottom fontWeight={600}>
          Why Bandit Games?
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <SportsEsportsIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom fontWeight={600}>
                  AI-Powered Games
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Play against intelligent AI opponents with multiple difficulty levels. Our MCTS-based AI provides a challenging experience for all skill levels.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => navigate('/games')}>Learn More</Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <GroupsIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom fontWeight={600}>
                  Multiplayer
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Challenge your friends or find opponents online. Real-time gameplay with smooth synchronization and matchmaking.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => navigate('/friends')}>Find Friends</Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <EmojiEventsIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" gutterBottom fontWeight={600}>
                  Achievements
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Track your progress, unlock achievements, and climb the leaderboards. Show off your gaming skills to the world.
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => navigate('/achievements')}>View Achievements</Button>
              </CardActions>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
