import { Routes, Route, useNavigate } from 'react-router-dom'
import { Box, AppBar, Toolbar, Typography, Container, Button, CircularProgress } from '@mui/material'
import { SportsEsports as GamesIcon, Home as HomeIcon, Login as LoginIcon, Logout as LogoutIcon, People as FriendsIcon, Person as ProfileIcon, EmojiEvents as AchievementsIcon, BarChart as StatsIcon, AdminPanelSettings as AdminIcon } from '@mui/icons-material'
import { GamesListPage } from './pages/Games/GamesListPage'
import { GameDetailsPage } from './pages/Games/GameDetailsPage'
import { LandingPage } from './pages/LandingPage'
import { LobbyPage } from './pages/LobbyPage'
import { PlayPage } from './pages/PlayPage'
import { FriendsPage } from './pages/FriendsPage'
import { ProfilePage } from './pages/ProfilePage'
import { ApiDocsPage } from './pages/ApiDocsPage'
import { AchievementsPage } from './pages/AchievementsPage'
import { StatsPage } from './pages/StatsPage'
import { AdminDashboardPage } from './pages/AdminDashboardPage'
import { ChatBot } from './components/chatbot/ChatBot'
import { useSecurity } from './hooks/useSecurity'

function App() {
  const navigate = useNavigate()
  const { isInitialised, isAuthenticated, login, logout, hasRole } = useSecurity()

  if (!isInitialised) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ px: { xs: 0 } }}>
            <GamesIcon sx={{ mr: 1.5, fontSize: 28 }} />
            <Typography
              variant="h6"
              component="div"
              sx={{
                flexGrow: 1,
                fontWeight: 700,
                letterSpacing: '-0.01em',
              }}
            >
              Bandit Games Platform
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              <Button
                color="inherit"
                startIcon={<HomeIcon />}
                onClick={() => navigate('/')}
                sx={{ fontWeight: 600, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
              >
                Home
              </Button>
              <Button
                color="inherit"
                startIcon={<GamesIcon />}
                onClick={() => navigate('/games')}
                sx={{ fontWeight: 600, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
              >
                Games
              </Button>
              {isAuthenticated() ? (
                <>
                  <Button
                    color="inherit"
                    startIcon={<FriendsIcon />}
                    onClick={() => navigate('/friends')}
                    sx={{ fontWeight: 600, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                  >
                    Friends
                  </Button>
                  <Button
                    color="inherit"
                    startIcon={<AchievementsIcon />}
                    onClick={() => navigate('/achievements')}
                    sx={{ fontWeight: 600, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                  >
                    Achievements
                  </Button>
                  <Button
                    color="inherit"
                    startIcon={<StatsIcon />}
                    onClick={() => navigate('/stats')}
                    sx={{ fontWeight: 600, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                  >
                    Stats
                  </Button>
                  <Button
                    color="inherit"
                    startIcon={<ProfileIcon />}
                    onClick={() => navigate('/profile')}
                    sx={{ fontWeight: 600, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                  >
                    Profile
                  </Button>
                  {hasRole('ADMIN') && (
                    <Button
                      color="inherit"
                      startIcon={<AdminIcon />}
                      onClick={() => navigate('/admin')}
                      sx={{ fontWeight: 600, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                    >
                      Admin
                    </Button>
                  )}
                  <Button
                    color="inherit"
                    startIcon={<LogoutIcon />}
                    onClick={logout}
                    sx={{ fontWeight: 600, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <Button
                  color="inherit"
                  startIcon={<LoginIcon />}
                  onClick={login}
                  sx={{ fontWeight: 600, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
                >
                  Login
                </Button>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/games" element={<GamesListPage />} />
          <Route path="/games/:gameId" element={<GameDetailsPage />} />
          <Route path="/lobby/:gameId" element={<LobbyPage />} />
          <Route path="/play/:gameId" element={<PlayPage />} />
          <Route path="/play/:gameId/:lobbyId" element={<PlayPage />} />
          <Route path="/friends" element={<FriendsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/api-docs" element={<ApiDocsPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
        </Routes>
      </Box>

      <Box
        component="footer"
        sx={{
          py: 4,
          px: 2,
          mt: 'auto',
          background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
          color: 'white',
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="body2" align="center" sx={{ opacity: 0.9, fontWeight: 500 }}>
            © 2025 Bandit Games Platform. All rights reserved.
          </Typography>
          <Typography variant="caption" align="center" display="block" sx={{ mt: 1, opacity: 0.7 }}>
            Built with React, TypeScript & Material-UI
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
            <Button
              size="small"
              onClick={() => navigate('/api-docs')}
              sx={{
                color: 'rgba(255,255,255,0.6)',
                fontSize: '0.75rem',
                textTransform: 'none',
                '&:hover': {
                  color: 'rgba(255,255,255,0.9)',
                  bgcolor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              For Developers
            </Button>
          </Box>
        </Container>
      </Box>

      <ChatBot />
    </Box>
  )
}

export default App
