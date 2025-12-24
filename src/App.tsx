/**
 * Root Application Component
 * Defines main routing and layout
 */

// External libraries
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Container, Button } from '@mui/material';
import { SportsEsports as GamesIcon, Home as HomeIcon } from '@mui/icons-material';
import axios from 'axios';

// Internal pages
import { GamesListPage } from './pages/Games/GamesListPage';
import { GameDetailsPage } from './pages/Games/GameDetailsPage';

// Components
import { ChatBot } from './components/chatbot/ChatBot';

axios.defaults.baseURL = 'http://localhost:8080'

function App() {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Header */}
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
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                color="inherit"
                startIcon={<HomeIcon />}
                onClick={() => navigate('/')}
                sx={{
                  fontWeight: 600,
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                Home
              </Button>
              <Button
                color="inherit"
                startIcon={<GamesIcon />}
                onClick={() => navigate('/games')}
                sx={{
                  fontWeight: 600,
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.1)',
                  },
                }}
              >
                Games
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.default' }}>
        <Routes>
          <Route path="/" element={<GamesListPage />} />
          <Route path="/games" element={<GamesListPage />} />
          <Route path="/games/:gameId" element={<GameDetailsPage />} />
          <Route path="/play/:gameId" element={<div>Play Page Coming Soon</div>} />
        </Routes>
      </Box>

      {/* Footer */}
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
          <Typography 
            variant="body2" 
            align="center"
            sx={{ 
              opacity: 0.9,
              fontWeight: 500,
            }}
          >
            © 2025 Bandit Games Platform. All rights reserved.
          </Typography>
          <Typography 
            variant="caption" 
            align="center" 
            display="block"
            sx={{ 
              mt: 1,
              opacity: 0.7,
            }}
          >
            Built with React, TypeScript & Material-UI
          </Typography>
        </Container>
      </Box>

      {/* Chatbot Widget */}
      <ChatBot />
    </Box>
  );
};

export default App;
