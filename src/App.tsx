/**
 * Root Application Component
 * Defines main routing and layout
 */

import { Routes, Route } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Container } from '@mui/material';
import GamesListPage from './pages/Games/GamesListPage';
import GameDetailsPage from './pages/Games/GameDetailsPage';
import axios from 'axios';

axios.defaults.baseURL = 'http://localhost:8080'

function App() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Header */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            🎮 Bandit Games Platform
          </Typography>
        </Toolbar>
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
          py: 3,
          px: 2,
          mt: 'auto',
          bgcolor: 'background.paper',
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            © 2025 Bandit Games Platform. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default App;
