import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
  Container,
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  TextField,
  Tabs,
  Tab,
  IconButton,
  Divider,
} from '@mui/material'
import { ArrowBack, PersonAdd, Check, Close, Search } from '@mui/icons-material'
import { useFriends } from '../hooks/useFriends'
import { useSecurity } from '../hooks/useSecurity'
import { searchUsers } from '../services/userService'
import type { BackendUser } from '../model/user'

type SearchFormData = {
  query: string
}

export function FriendsPage() {
  const navigate = useNavigate()
  const { loggedInUser, isAuthenticated } = useSecurity()
  const {
    friendships,
    sentRequests,
    receivedRequests,
    isLoading,
    error,
    sendFriendRequest,
    acceptRequest,
    rejectRequest,
    isSending,
  } = useFriends()

  const [tabValue, setTabValue] = useState(0)
  const [searchResults, setSearchResults] = useState<BackendUser[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const {
    register,
    handleSubmit,
  } = useForm<SearchFormData>({
    defaultValues: {
      query: '',
    },
  })

  const onSearch = async (data: SearchFormData) => {
    if (!data.query.trim()) return
    setIsSearching(true)
    try {
      const results = await searchUsers(data.query)
      setSearchResults(results.filter((u) => u.id !== loggedInUser?.id))
    } catch (err) {
      console.error('Search failed:', err)
    } finally {
      setIsSearching(false)
    }
  }

  const handleSendRequest = async (username: string) => {
    if (!loggedInUser?.id) return
    try {
      await sendFriendRequest({ receiverUsername: username })
      setSearchResults((prev) => prev.filter((u) => u.username !== username))
    } catch (err) {
      console.error('Failed to send friend request:', err)
    }
  }

  const handleAccept = async (requestId: string) => {
    try {
      await acceptRequest(requestId)
    } catch (err) {
      console.error('Failed to accept request:', err)
    }
  }

  const handleReject = async (requestId: string) => {
    try {
      await rejectRequest(requestId)
    } catch (err) {
      console.error('Failed to reject request:', err)
    }
  }

  if (!isAuthenticated()) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning">Please login to view friends</Alert>
        <Button onClick={() => navigate('/games')} sx={{ mt: 2 }} startIcon={<ArrowBack />}>
          Back to Games
        </Button>
      </Container>
    )
  }

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <CircularProgress size={60} />
      </Box>
    )
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">Error loading friends: {error.message}</Alert>
      </Container>
    )
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button onClick={() => navigate('/games')} sx={{ mb: 3 }} startIcon={<ArrowBack />}>
        Back to Games
      </Button>

      <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
        Friends
      </Typography>

      <Paper sx={{ mb: 4 }}>
        <Tabs value={tabValue} onChange={(_, v) => setTabValue(v)}>
          <Tab label={`Friends (${friendships.length})`} />
          <Tab label={`Requests (${receivedRequests.length})`} />
          <Tab label="Add Friend" />
        </Tabs>
      </Paper>

      {tabValue === 0 && (
        <Paper>
          {friendships.length > 0 ? (
            <List>
              {friendships.map((friendship) => (
                <ListItem key={friendship.id} divider>
                  <ListItemText
                    primary={`${friendship.friendFirstName} ${friendship.friendLastName}`}
                    secondary={`@${friendship.friendUsername}`}
                  />
                </ListItem>
              ))}
            </List>
          ) : (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography color="text.secondary">No friends yet</Typography>
            </Box>
          )}
        </Paper>
      )}

      {tabValue === 1 && (
        <Paper>
          {receivedRequests.length > 0 ? (
            <List>
              {receivedRequests.map((request) => (
                <ListItem key={request.id} divider>
                  <ListItemText
                    primary={`${request.otherUserFirstName} ${request.otherUserLastName}`}
                    secondary={`@${request.otherUserUsername}`}
                  />
                  <ListItemSecondaryAction>
                    <IconButton color="success" onClick={() => handleAccept(request.id)}>
                      <Check />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleReject(request.id)}>
                      <Close />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          ) : (
            <Box sx={{ p: 4, textAlign: 'center' }}>
              <Typography color="text.secondary">No pending requests</Typography>
            </Box>
          )}

          {sentRequests.length > 0 && (
            <>
              <Divider />
              <Typography variant="subtitle2" sx={{ p: 2, bgcolor: 'grey.100' }}>
                Sent Requests
              </Typography>
              <List>
                {sentRequests.map((request) => (
                  <ListItem key={request.id} divider>
                    <ListItemText
                      primary={`${request.otherUserFirstName} ${request.otherUserLastName}`}
                      secondary={`@${request.otherUserUsername} • Awaiting response`}
                    />
                  </ListItem>
                ))}
              </List>
            </>
          )}
        </Paper>
      )}

      {tabValue === 2 && (
        <Paper sx={{ p: 3 }}>
          <form onSubmit={handleSubmit(onSearch)}>
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <TextField
                fullWidth
                placeholder="Search by username or email"
                {...register('query')}
              />
              <Button
                type="submit"
                variant="contained"
                disabled={isSearching}
                startIcon={<Search />}
              >
                Search
              </Button>
            </Box>
          </form>

          {isSearching ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : searchResults.length > 0 ? (
            <List>
              {searchResults.map((user) => (
                <ListItem key={user.id} divider>
                  <ListItemText
                    primary={user.username}
                    secondary={user.email}
                  />
                  <ListItemSecondaryAction>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<PersonAdd />}
                      onClick={() => handleSendRequest(user.username)}
                      disabled={isSending}
                    >
                      Add
                    </Button>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography color="text.secondary" textAlign="center">
              Search for users to add as friends
            </Typography>
          )}
        </Paper>
      )}
    </Container>
  )
}
