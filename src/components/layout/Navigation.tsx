import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Box, Divider } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import SportsEsportsIcon from '@mui/icons-material/SportsEsports'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import PeopleIcon from '@mui/icons-material/People'
import SettingsIcon from '@mui/icons-material/Settings'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import { useNavigate } from 'react-router'
import { useSecurity } from '../../hooks/useSecurity'

type NavigationProps = {
  isOpen: boolean
  onClose: () => void
}

export function Navigation({ isOpen, onClose }: NavigationProps) {
  const navigate = useNavigate()
  const { isAuthenticated, hasRole } = useSecurity()

  const handleNavigate = (path: string) => {
    navigate(path)
    onClose()
  }

  return (
    <Drawer open={isOpen} onClose={onClose}>
      <Box sx={{ width: 280 }} role="presentation">
        <List>
          <ListItem disablePadding>
            <ListItemButton onClick={() => handleNavigate('/')}>
              <ListItemIcon><HomeIcon /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton onClick={() => handleNavigate('/games')}>
              <ListItemIcon><SportsEsportsIcon /></ListItemIcon>
              <ListItemText primary="Games" />
            </ListItemButton>
          </ListItem>

          {isAuthenticated() && (
            <>
              <ListItem disablePadding>
                <ListItemButton onClick={() => handleNavigate('/achievements')}>
                  <ListItemIcon><EmojiEventsIcon /></ListItemIcon>
                  <ListItemText primary="Achievements" />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton onClick={() => handleNavigate('/friends')}>
                  <ListItemIcon><PeopleIcon /></ListItemIcon>
                  <ListItemText primary="Friends" />
                </ListItemButton>
              </ListItem>

              <ListItem disablePadding>
                <ListItemButton onClick={() => handleNavigate('/settings')}>
                  <ListItemIcon><SettingsIcon /></ListItemIcon>
                  <ListItemText primary="Settings" />
                </ListItemButton>
              </ListItem>
            </>
          )}
        </List>

        {hasRole('admin') && (
          <>
            <Divider />
            <List>
              <ListItem disablePadding>
                <ListItemButton onClick={() => handleNavigate('/admin')}>
                  <ListItemIcon><AdminPanelSettingsIcon /></ListItemIcon>
                  <ListItemText primary="Admin Dashboard" />
                </ListItemButton>
              </ListItem>
            </List>
          </>
        )}
      </Box>
    </Drawer>
  )
}
