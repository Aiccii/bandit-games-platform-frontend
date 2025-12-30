# Bandit Games Platform

A modern multiplayer gaming platform built with React, TypeScript, and Material-UI. Play classic games like TicTacToe against friends or AI opponents, track achievements, and compete on leaderboards.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript)
![MUI](https://img.shields.io/badge/MUI-5-007FFF?logo=mui)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)

## Features

### Gaming
- **Multiple Games** - TicTacToe with more games coming soon
- **Game Modes** - Player vs Player (PvP), Player vs AI (PvAI), Player vs ML (PvML)
- **AI Difficulty Levels** - Random, Beginner, Intermediate, Advanced, Expert, Adaptive
- **Real-time Gameplay** - Live game state synchronization

### Lobby System
- **Public Lobbies** - Open for anyone to join
- **Private Lobbies** - Invite-only with friend invitations
- **Quick Play** - Jump straight into a game against AI

### Social
- **Friends System** - Send/accept friend requests
- **User Search** - Find players by username or email
- **Lobby Invitations** - Invite friends to private games

### Progression
- **Achievements** - Unlock achievements for each game
- **Statistics** - Track wins, losses, draws, and win rates
- **Per-Game Stats** - Separate statistics for each game and mode

### Admin Panel
- **Create Games** - Add new games to the platform
- **Create Achievements** - Define achievements with custom criteria

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 |
| Language | TypeScript 5.6 |
| Build Tool | Vite 5 |
| UI Library | Material-UI (MUI) 5 |
| State Management | TanStack React Query 5 |
| Routing | React Router 7 |
| Forms | React Hook Form |
| HTTP Client | Axios |
| Authentication | Keycloak (OAuth2 + PKCE) |

## Prerequisites

- Node.js 18+
- npm or yarn
- Keycloak server (for authentication)
- Backend API server

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bandit_frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:8080
   VITE_KC_URL=http://localhost:8180
   VITE_KC_REALM=bandit-games
   VITE_KC_CLIENT_ID=bandit-client
   VITE_CHATBOT_API_URL=http://localhost:8000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8080` |
| `VITE_KC_URL` | Keycloak server URL | `http://localhost:8180` |
| `VITE_KC_REALM` | Keycloak realm name | `bandit-games` |
| `VITE_KC_CLIENT_ID` | Keycloak client ID | `bandit-client` |
| `VITE_CHATBOT_API_URL` | AI Chatbot API URL | `http://localhost:8000` |

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── chatbot/         # AI chatbot widget
│   └── ...
├── context/             # React context providers
│   └── SecurityContext  # Authentication context
├── hooks/               # Custom React hooks
│   ├── useAdmin.ts      # Admin operations
│   ├── useFriends.ts    # Friend management
│   ├── useGames.ts      # Game fetching
│   ├── useGameSession.ts# Game session management
│   ├── useLobby.ts      # Lobby operations
│   ├── useProfile.ts    # User profile
│   ├── useSecurity.ts   # Authentication hook
│   └── ...
├── model/               # TypeScript type definitions
│   ├── Game.ts
│   ├── GameSession.ts
│   ├── Achievement.ts
│   └── ...
├── pages/               # Page components
│   ├── Games/           # Game-related pages
│   ├── AdminDashboardPage.tsx
│   ├── FriendsPage.tsx
│   ├── LobbyPage.tsx
│   ├── PlayPage.tsx
│   ├── ProfilePage.tsx
│   ├── StatsPage.tsx
│   └── ...
├── services/            # API service layer
│   ├── api.ts           # Axios instance
│   ├── adminService.ts  # Admin API calls
│   ├── gameService.ts   # Game API calls
│   └── ...
├── theme/               # MUI theme configuration
├── App.tsx              # Main application component
└── main.tsx             # Application entry point
```

## Authentication

The platform uses **Keycloak** for authentication with the **Authorization Code Flow + PKCE** (the recommended flow for SPAs).

### User Roles
- **USER** - Standard user access
- **ADMIN** - Access to admin dashboard for managing games and achievements

### Keycloak Setup

1. Create a new client in Keycloak with:
   - Client ID: `bandit-client`
   - Client authentication: OFF (public client)
   - Standard flow: Enabled
   - Valid redirect URIs: `http://localhost:3000/*`
   - Web origins: `+`

2. Configure PKCE:
   - Advanced → Proof Key for Code Exchange: `S256`

## Pages Overview

| Route | Page | Auth Required | Description |
|-------|------|---------------|-------------|
| `/` | Landing | No | Home page |
| `/games` | Games List | No | Browse available games |
| `/games/:id` | Game Details | No | View game info and achievements |
| `/lobby/:gameId` | Lobby | Yes | Create/join game lobbies |
| `/play/:gameId` | Play | Yes | Active game session |
| `/friends` | Friends | Yes | Manage friends and requests |
| `/profile` | Profile | Yes | Edit user profile |
| `/achievements` | Achievements | Yes | View unlocked achievements |
| `/stats` | Statistics | Yes | View game statistics |
| `/admin` | Admin Dashboard | Admin | Manage games and achievements |

## API Integration

The frontend communicates with a REST API backend. Key endpoints:

### Games
- `GET /games` - List all games
- `GET /games/:id` - Get game details

### Lobbies
- `GET /lobbies` - List available lobbies
- `POST /lobbies` - Create a lobby
- `POST /lobbies/:id/join` - Join a lobby

### Game Sessions
- `POST /sessions` - Create a game session
- `GET /sessions/:id` - Get session state
- `POST /sessions/:id/move` - Make a move

### Admin (requires ADMIN role)
- `POST /create-game` - Create a new game
- `POST /create-game-achievement` - Create an achievement

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request


---

Built with React, TypeScript & Material-UI
