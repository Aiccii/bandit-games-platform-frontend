import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ThemeProvider, CssBaseline, Container } from "@mui/material"
import axios from "axios"
import { theme } from "./theme/theme"
import SecurityContextProvider from "./context/SecurityContextProvider"
import { Header } from "./components/layout/Header"
import { Navigation } from "./components/layout/Navigation"
import { RouteGuard } from "./components/common/RouteGuard"
import { LandingPage } from "./pages/LandingPage"
import { GamesPage } from "./pages/GamesPage"
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage"

// Configure Axios
axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
})

function App() {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false)

  return (
    <QueryClientProvider client={queryClient}>
      <SecurityContextProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <BrowserRouter>
            <Header onMenuClick={() => setIsNavigationOpen(true)} />
            <Navigation isOpen={isNavigationOpen} onClose={() => setIsNavigationOpen(false)} />
            <Container maxWidth={false} disableGutters>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/games" element={<GamesPage />} />

                {/* Admin Routes (Protected) */}
                <Route
                  path="/admin"
                  element={
                    <RouteGuard requiredRole="admin">
                      <AdminDashboardPage />
                    </RouteGuard>
                  }
                />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </Container>
          </BrowserRouter>
        </ThemeProvider>
      </SecurityContextProvider>
    </QueryClientProvider>
  )
}

export default App
