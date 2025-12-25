import {
  Box,
  Container,
  Typography,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import {
  SportsEsports,
  Group,
  People,
  Api,
  ExpandMore,
} from '@mui/icons-material'

export const ApiDocsPage = () => {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
          color: 'white',
          py: { xs: 6, md: 8 },
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              mb: 2,
            }}
          >
            API Documentation
          </Typography>
          <Typography
            variant="h6"
            sx={{
              opacity: 0.9,
              fontWeight: 400,
            }}
          >
            RESTful API endpoints for the Bandit Games Platform
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Accordion defaultExpanded elevation={0} sx={{ border: '1px solid', borderColor: 'divider', '&:before': { display: 'none' }, borderRadius: '12px !important', mb: 2 }}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Api sx={{ color: '#6366f1' }} />
              <Typography sx={{ fontWeight: 600 }}>User & Game Endpoints</Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, width: 100 }}>Method</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Endpoint</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/users</TableCell><TableCell>Get all users</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/users/{'{id}'}</TableCell><TableCell>Get user by ID</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/users/search?query=</TableCell><TableCell>Search users</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="PUT" size="small" sx={{ bgcolor: '#fef3c7', color: '#92400e' }} /></TableCell><TableCell>/users/favourite-games/add</TableCell><TableCell>Add game to favorites</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/all-games</TableCell><TableCell>Get all available games</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/games/{'{id}'}</TableCell><TableCell>Get game details</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/create-game</TableCell><TableCell>Create new game (admin)</TableCell></TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </AccordionDetails>
        </Accordion>

        <Accordion elevation={0} sx={{ border: '1px solid', borderColor: 'divider', '&:before': { display: 'none' }, borderRadius: '12px !important', mb: 2 }}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <People sx={{ color: '#ec4899' }} />
              <Typography sx={{ fontWeight: 600 }}>Friend Endpoints</Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, width: 100 }}>Method</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Endpoint</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/create-friend-request</TableCell><TableCell>Send friend request</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="PUT" size="small" sx={{ bgcolor: '#fef3c7', color: '#92400e' }} /></TableCell><TableCell>/accept-friend-request/{'{id}'}</TableCell><TableCell>Accept request</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="PUT" size="small" sx={{ bgcolor: '#fef3c7', color: '#92400e' }} /></TableCell><TableCell>/reject-friend-request/{'{id}'}</TableCell><TableCell>Reject request</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="DELETE" size="small" sx={{ bgcolor: '#fee2e2', color: '#991b1b' }} /></TableCell><TableCell>/friendships?friendshipId=</TableCell><TableCell>Remove friend</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/my-friendships</TableCell><TableCell>Get your friends</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/my-friend-requests/sent</TableCell><TableCell>Get sent requests</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/my-friend-requests/received</TableCell><TableCell>Get received requests</TableCell></TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </AccordionDetails>
        </Accordion>

        <Accordion elevation={0} sx={{ border: '1px solid', borderColor: 'divider', '&:before': { display: 'none' }, borderRadius: '12px !important', mb: 2 }}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Group sx={{ color: '#8b5cf6' }} />
              <Typography sx={{ fontWeight: 600 }}>Lobby & Invitation Endpoints</Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, width: 100 }}>Method</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Endpoint</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/users/{'{userId}'}/lobbies</TableCell><TableCell>Create lobby</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/lobbies/{'{lobbyId}'}/join</TableCell><TableCell>Join lobby</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/lobbies/{'{lobbyId}'}/leave</TableCell><TableCell>Leave lobby</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/api/lobbies/{'{lobbyId}'}/start</TableCell><TableCell>Start game</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="DELETE" size="small" sx={{ bgcolor: '#fee2e2', color: '#991b1b' }} /></TableCell><TableCell>/api/lobbies/{'{lobbyId}'}</TableCell><TableCell>Delete lobby</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/games/{'{gameId}'}/lobbies</TableCell><TableCell>Get available lobbies</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/lobbies/{'{lobbyId}'}/invite</TableCell><TableCell>Send invitation</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/invitations/{'{id}'}/accept</TableCell><TableCell>Accept invitation</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/invitations/{'{id}'}/decline</TableCell><TableCell>Decline invitation</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/users/{'{userId}'}/invitations</TableCell><TableCell>Get pending invitations</TableCell></TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </AccordionDetails>
        </Accordion>

        <Accordion elevation={0} sx={{ border: '1px solid', borderColor: 'divider', '&:before': { display: 'none' }, borderRadius: '12px !important' }}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <SportsEsports sx={{ color: '#22c55e' }} />
              <Typography sx={{ fontWeight: 600 }}>Game Session & Achievement Endpoints</Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, width: 100 }}>Method</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Endpoint</TableCell>
                    <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/api/sessions</TableCell><TableCell>Create game session</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/api/sessions/{'{sessionId}'}/moves</TableCell><TableCell>Make move</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/api/sessions/{'{sessionId}'}</TableCell><TableCell>Get session details</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/api/sessions/{'{sessionId}'}/state</TableCell><TableCell>Get game state</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/api/sessions/users/{'{userId}'}/active</TableCell><TableCell>Check active session</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="POST" size="small" sx={{ bgcolor: '#dbeafe', color: '#1d4ed8' }} /></TableCell><TableCell>/users/{'{userId}'}/achievements/{'{id}'}/unlock</TableCell><TableCell>Unlock achievement</TableCell></TableRow>
                  <TableRow><TableCell><Chip label="GET" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} /></TableCell><TableCell>/users/{'{userId}'}/games/{'{gameId}'}/achievements</TableCell><TableCell>Get user achievements</TableCell></TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </AccordionDetails>
        </Accordion>
      </Container>
    </Box>
  )
}
