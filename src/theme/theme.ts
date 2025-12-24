import { alpha, createTheme } from "@mui/material"
import { brand, gray } from "./colors"

export const theme = createTheme({
  palette: {
    primary: {
      light: brand[200],
      main: brand[400],
      dark: brand[700],
      contrastText: '#fff',
    },
    divider: alpha(gray[300], 0.4),
    background: {
      default: 'hsl(0, 0%, 99%)',
      paper: gray[50]
    },
    text: {
      primary: gray[800],
      secondary: gray[600],
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
})
