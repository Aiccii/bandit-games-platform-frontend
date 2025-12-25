import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
} from '@mui/material'
import {
  Group,
  EmojiEvents,
  Person,
  Mail,
  Security,
  Storage,
  Cloud,
  Code,
  CheckCircle,
  GridOn,
  SmartToy,
  People,
  Lock,
  Public,
  PlayArrow,
  Cancel,
  Schedule,
} from '@mui/icons-material'

export const LandingPage = () => {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)',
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
            background: 'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Typography
            variant="h2"
            component="h1"
            sx={{
              fontWeight: 800,
              mb: 3,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              background: 'linear-gradient(135deg, #fff 0%, #c7d2fe 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Bandit Platform
          </Typography>
          <Typography
            variant="h5"
            sx={{
              mb: 4,
              opacity: 0.9,
              maxWidth: 800,
              lineHeight: 1.6,
              fontWeight: 400,
            }}
          >
            A multiplayer gaming platform that allows users to play games against each other or against AI opponents.
            Featuring a social system with friends, lobby-based matchmaking, and achievement tracking.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Chip label="Multiplayer" sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', color: 'white', fontWeight: 600, backdropFilter: 'blur(4px)' }} />
            <Chip label="AI Opponents" sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', color: 'white', fontWeight: 600, backdropFilter: 'blur(4px)' }} />
            <Chip label="Social Features" sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', color: 'white', fontWeight: 600, backdropFilter: 'blur(4px)' }} />
            <Chip label="Achievements" sx={{ bgcolor: 'rgba(255, 255, 255, 0.2)', color: 'white', fontWeight: 600, backdropFilter: 'blur(4px)' }} />
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        {/* Implemented Games Section */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: '#1e293b' }}>
            Implemented Games
          </Typography>
          <Card
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <GridOn sx={{ color: 'white', fontSize: 28 }} />
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    TicTacToe
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Classic 3x3 grid game
                  </Typography>
                </Box>
              </Box>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <List dense>
                    <ListItem>
                      <ListItemIcon><CheckCircle sx={{ color: '#22c55e' }} /></ListItemIcon>
                      <ListItemText primary="Game modes: Player vs Player (PvP), Player vs AI (PvAI)" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><CheckCircle sx={{ color: '#22c55e' }} /></ListItemIcon>
                      <ListItemText primary="AI difficulty levels: Easy, Intermediate, Hard" />
                    </ListItem>
                  </List>
                </Grid>
                <Grid item xs={12} md={6}>
                  <List dense>
                    <ListItem>
                      <ListItemIcon><CheckCircle sx={{ color: '#22c55e' }} /></ListItemIcon>
                      <ListItemText primary="Real-time game state with turn tracking" />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><CheckCircle sx={{ color: '#22c55e' }} /></ListItemIcon>
                      <ListItemText primary="Win/loss/draw detection" />
                    </ListItem>
                  </List>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Box>

        {/* Core Features Section */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: '#1e293b' }}>
            Core Features
          </Typography>
          <Grid container spacing={3}>
            {/* Multiplayer Lobby System */}
            <Grid item xs={12} md={6}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    borderColor: '#6366f1',
                    boxShadow: '0 4px 20px rgba(99, 102, 241, 0.15)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Group sx={{ color: '#6366f1', fontSize: 32 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Multiplayer Lobby System
                    </Typography>
                  </Box>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><Public fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Create public lobbies that anyone can join" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><Lock fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Create private lobbies for invite-only games" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><PlayArrow fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Start game when minimum players are met" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><Cancel fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Leave or delete lobbies before game starts" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>

            {/* Lobby Invitations */}
            <Grid item xs={12} md={6}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    borderColor: '#8b5cf6',
                    boxShadow: '0 4px 20px rgba(139, 92, 246, 0.15)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Mail sx={{ color: '#8b5cf6', fontSize: 32 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Lobby Invitations
                    </Typography>
                  </Box>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Invite friends to join your private lobby" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Accept or decline incoming invitations" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><Schedule fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Invitations have expiration time" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="View all pending invitations" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>

            {/* Friend System */}
            <Grid item xs={12} md={6}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    borderColor: '#ec4899',
                    boxShadow: '0 4px 20px rgba(236, 72, 153, 0.15)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <People sx={{ color: '#ec4899', fontSize: 32 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Friend System
                    </Typography>
                  </Box>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Send friend requests to other users" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Accept or reject incoming requests" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="View and manage friend list" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Search users by username or email" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>

            {/* Achievement System */}
            <Grid item xs={12} md={6}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    borderColor: '#22c55e',
                    boxShadow: '0 4px 20px rgba(34, 197, 94, 0.15)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <EmojiEvents sx={{ color: '#22c55e', fontSize: 32 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      Achievement System
                    </Typography>
                  </Box>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Each game has its own set of achievements" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Unlock achievements by meeting criteria" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Track progress as percentage" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemIcon sx={{ minWidth: 32 }}><CheckCircle fontSize="small" sx={{ color: '#64748b' }} /></ListItemIcon>
                      <ListItemText primary="Achievements record unlock timestamp" primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>

            {/* User Management */}
            <Grid item xs={12}>
              <Card
                elevation={0}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    borderColor: '#0ea5e9',
                    boxShadow: '0 4px 20px rgba(14, 165, 233, 0.15)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Person sx={{ color: '#0ea5e9', fontSize: 32 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      User Management
                    </Typography>
                  </Box>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={3}>
                      <Typography variant="body2" color="text.secondary">
                        Automatic registration on first Keycloak login
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <Typography variant="body2" color="text.secondary">
                        Profile: username, email, first/last name
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <Typography variant="body2" color="text.secondary">
                        User roles: Regular User, Admin
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <Typography variant="body2" color="text.secondary">
                        Add games to favorites list
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* Game Modes Section */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: '#1e293b' }}>
            Game Modes
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  textAlign: 'center',
                }}
              >
                <People sx={{ fontSize: 48, color: '#6366f1', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  PvP - Player vs Player
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Two human players compete in turn-based gameplay with real-time state synchronization.
                  Requires a lobby with at least 2 participants.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  textAlign: 'center',
                }}
              >
                <SmartToy sx={{ fontSize: 48, color: '#8b5cf6', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                  PvAI - Player vs AI
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Single player against computer opponent. Creates an AI_ONLY lobby automatically.
                  Configurable difficulty: easy, intermediate, hard.
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Lobby States
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Chip label="WAITING" size="small" sx={{ bgcolor: '#fef3c7', color: '#92400e' }} />
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                    Accepting players, game not started
                  </Typography>
                  <Chip label="IN_PROGRESS" size="small" sx={{ bgcolor: '#dcfce7', color: '#166534' }} />
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                    Game is active
                  </Typography>
                  <Chip label="CANCELLED" size="small" sx={{ bgcolor: '#fee2e2', color: '#991b1b' }} />
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
                    Lobby was disbanded
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Box>

        <Divider sx={{ my: 8 }} />

        {/* Technology Stack Section */}
        <Box sx={{ mb: 8 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: '#1e293b' }}>
            Technology Stack
          </Typography>
          <Grid container spacing={3}>
            {/* Backend */}
            <Grid item xs={12} md={6}>
              <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Code sx={{ color: '#6366f1', fontSize: 28 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>Backend</Typography>
                  </Box>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="Spring Boot 3.5.7 with Java 21"
                        secondary="Spring Modulith for modular monolith architecture"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="Hexagonal Architecture"
                        secondary="Ports & Adapters pattern"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="CQRS-style Controllers"
                        secondary="Separating commands and queries"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>

            {/* Authentication */}
            <Grid item xs={12} md={6}>
              <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Security sx={{ color: '#8b5cf6', fontSize: 28 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>Authentication & Security</Typography>
                  </Box>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="Keycloak OAuth2"
                        secondary="Identity provider with SSO"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="JWT Token Authentication"
                        secondary="Stateless session management"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="Role-based Authorization"
                        secondary="USER and ADMIN roles"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>

            {/* Database */}
            <Grid item xs={12} md={6}>
              <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Storage sx={{ color: '#22c55e', fontSize: 28 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>Database & Messaging</Typography>
                  </Box>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="PostgreSQL"
                        secondary="Spring Data JPA with Hibernate ORM"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="RabbitMQ"
                        secondary="Event-driven cross-module communication"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="MapStruct"
                        secondary="Entity mapping"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>

            {/* Infrastructure */}
            <Grid item xs={12} md={6}>
              <Card elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Cloud sx={{ color: '#0ea5e9', fontSize: 28 }} />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>Infrastructure</Typography>
                  </Box>
                  <List dense>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="Docker Compose"
                        secondary="Local development environment"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="PostgreSQL :5443"
                        secondary="Database container"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="RabbitMQ :5672 / :15672"
                        secondary="AMQP and Management UI"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemText
                        primary="Keycloak :8180"
                        secondary="Identity provider"
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* Lobby Visibility Section */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: '#1e293b' }}>
            Lobby Visibility Types
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  textAlign: 'center',
                }}
              >
                <Public sx={{ fontSize: 40, color: '#22c55e', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>PUBLIC</Typography>
                <Typography variant="body2" color="text.secondary">
                  Anyone can join the lobby
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  textAlign: 'center',
                }}
              >
                <Lock sx={{ fontSize: 40, color: '#f59e0b', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>PRIVATE</Typography>
                <Typography variant="body2" color="text.secondary">
                  Invite-only, friends must be invited
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  textAlign: 'center',
                }}
              >
                <SmartToy sx={{ fontSize: 40, color: '#8b5cf6', mb: 1 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>AI_ONLY</Typography>
                <Typography variant="body2" color="text.secondary">
                  Single player vs AI mode
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  )
}
