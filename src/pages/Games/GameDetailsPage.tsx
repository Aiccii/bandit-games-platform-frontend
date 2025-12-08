/**
 * GameDetailsPage - Example component following project standards
 * Demonstrates: function declaration, useState, useNavigate, custom hooks
 */

import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
} from '@mui/material';
import { useGameDetails } from '../../hooks/useGameDetails';

function GameDetailsPage() {
  // Navigation hook
  const navigate = useNavigate();
  const { gameId } = useParams<{ gameId: string }>();
  
  // Local component state
  const [showFullDescription, setShowFullDescription] = useState(false);
  
  // Custom hook combining useState + useQuery
  const {
    game,
    isLoading,
    error,
    refetch,
    selectedTab,
    switchTab,
  } = useGameDetails(Number(gameId));

  // Event handlers
  const handleBackClick = () => {
    navigate('/games');
  };

  const handlePlayClick = () => {
    if (gameId) {
      navigate(`/play/${gameId}`);
    }
  };

  const handleTabChange = (_event: unknown, newValue: 'details' | 'reviews' | 'achievements') => {
    switchTab(newValue);
  };

  const toggleDescription = () => {
    setShowFullDescription(!showFullDescription);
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
          Error loading game details: {error.message}
        </Alert>
        <Button onClick={handleBackClick} sx={{ mt: 2 }}>
          Back to Games
        </Button>
      </Container>
    );
  }

  // Not found state
  if (!game) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Game not found</Alert>
        <Button onClick={handleBackClick} sx={{ mt: 2 }}>
          Back to Games
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Button onClick={handleBackClick} sx={{ mb: 2 }}>
          ← Back to Games
        </Button>
        
        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
          {game.name}
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            mb: 2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: showFullDescription ? 'block' : '-webkit-box',
            WebkitLineClamp: showFullDescription ? 'unset' : 3,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {game.description}
        </Typography>

        <Button size="small" onClick={toggleDescription}>
          {showFullDescription ? 'Show Less' : 'Show More'}
        </Button>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={selectedTab} onChange={handleTabChange}>
          <Tab label="Details" value="details" />
          <Tab label="Reviews" value="reviews" />
          <Tab label="Achievements" value="achievements" />
        </Tabs>
      </Box>

      {/* Tab Content */}
      <Box sx={{ mb: 3 }}>
        {selectedTab === 'details' && (
          <Box>
            <Typography variant="h6">Game Details</Typography>
            <Typography>Players: {game.minPlayers}-{game.maxPlayers}</Typography>
            {game.difficulty && <Typography>Difficulty: {game.difficulty}</Typography>}
            {game.category && <Typography>Category: {game.category}</Typography>}
          </Box>
        )}
        
        {selectedTab === 'reviews' && (
          <Typography>Reviews coming soon...</Typography>
        )}
        
        {selectedTab === 'achievements' && (
          <Typography>Achievements coming soon...</Typography>
        )}
      </Box>

      {/* Action Button */}
      <Button
        variant="contained"
        size="large"
        color="primary"
        onClick={handlePlayClick}
      >
        Play Now
      </Button>
    </Container>
  );
}

export default GameDetailsPage;
