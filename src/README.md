# React + TypeScript Game Platform - Frontend Architecture

## 📋 Overview

This is a modern, scalable React-based game platform frontend built with TypeScript, Material-UI, and a comprehensive suite of modern web technologies. The architecture emphasizes maintainability, type safety, and developer experience through feature-based organization and clear separation of concerns.

---

## 🛠 Tech Stack

### Core Framework
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool and dev server

### UI & Styling
- **Material-UI (MUI)** - Comprehensive React component library
- **Emotion** - CSS-in-JS library for styling
- **MUI Theme System** - Centralized theming and design tokens

### Routing & Navigation
- **React Router v7** - Declarative routing with data loading
- **RouteGuard Component** - Protected route implementation

### State Management & Data Fetching
- **React Context API** - Global state management (auth, app state)
- **TanStack React Query** - Server state management, caching, and synchronization
- **Custom Hooks** - Abstraction layer for data fetching logic

### Authentication & Security
- **Keycloak** - OAuth2/OIDC authentication provider
- **PKCE Flow** - Authorization Code Flow with Proof Key for Code Exchange
- **JWT Tokens** - Role-based access control

### HTTP Client
- **Axios** - Promise-based HTTP client with interceptors

---

## 📁 Folder Structure

```
src/
├── components/              # Reusable UI components
│   ├── common/             # Generic, reusable components (Button, Card, Modal, etc.)
│   └── layout/             # Layout components (Header, Sidebar, Footer, etc.)
│
├── context/                # React Context providers
│   ├── AuthContext.tsx     # Authentication state and methods
│   ├── AppContext.tsx      # Global application state
│   └── ThemeContext.tsx    # Theme preferences
│
├── hooks/                  # Custom React hooks
│   ├── useAuth.ts          # Authentication hook
│   ├── useGames.ts         # Games data fetching hook
│   ├── useFriends.ts       # Social features hook
│   ├── useAI.ts            # AI/ML integration hook
│   └── ...                 # Other domain-specific hooks
│
├── model/                  # TypeScript types and interfaces
│   ├── User.ts             # User-related types
│   ├── Game.ts             # Game-related types
│   ├── Match.ts            # Match/Lobby types
│   ├── AI.ts               # AI/ML types
│   └── api/                # API request/response types
│
├── pages/                  # Feature-based page components
│   ├── Authentication/     # Auth-related pages
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── ProfilePage.tsx
│   │   └── AccountSettingsPage.tsx
│   │
│   ├── Games/              # Game browsing and details
│   │   ├── GamesListPage.tsx
│   │   ├── GameDetailsPage.tsx
│   │   └── GameAchievementsPage.tsx
│   │
│   ├── Lobby/              # Matchmaking and lobby
│   │   ├── LobbyPage.tsx
│   │   └── MatchStatusPage.tsx
│   │
│   ├── Gameplay/           # Active gameplay screens
│   │   ├── GamePage.tsx
│   │   └── GameReplayPage.tsx
│   │
│   ├── Social/             # Social features
│   │   ├── FriendsListPage.tsx
│   │   └── FriendDetailsPage.tsx
│   │
│   ├── AI/                 # AI/ML management and monitoring
│   │   ├── AIShowcasePage.tsx
│   │   ├── AIMonitoringPage.tsx
│   │   ├── ModelPredictionsPage.tsx
│   │   └── DatasetManagementPage.tsx
│   │
│   ├── Chatbot/            # Chatbot and assistance
│   │   ├── ChatbotPage.tsx
│   │   └── RulesAssistantPage.tsx
│   │
│   ├── Admin/              # Admin-only pages
│   │   ├── AdminDashboardPage.tsx
│   │   ├── AdminModelManagementPage.tsx
│   │   └── AdminGameIntegrationGuidePage.tsx
│   │
│   └── Optional/           # Additional features
│       ├── RecommendationsPage.tsx
│       └── GenericFrameworkDemoPage.tsx
│
├── services/               # API service layer (Axios)
│   ├── api.ts              # Base Axios configuration
│   ├── authService.ts      # Authentication API calls
│   ├── gameService.ts      # Game-related API calls
│   ├── lobbyService.ts     # Lobby/Match API calls
│   ├── socialService.ts    # Friends/Social API calls
│   ├── aiService.ts        # AI/ML API calls
│   └── interceptors.ts     # Axios interceptors (auth, error handling)
│
├── theme/                  # MUI theme configuration
│   ├── theme.ts            # Main theme definition
│   ├── palette.ts          # Color palette
│   ├── typography.ts       # Typography settings
│   └── components.ts       # Component style overrides
│
├── utils/                  # Helper functions and utilities
│   ├── formatters.ts       # Date, number, string formatters
│   ├── validators.ts       # Input validation functions
│   ├── constants.ts        # App-wide constants
│   └── storage.ts          # LocalStorage/SessionStorage helpers
│
├── App.tsx                 # Root component
├── main.tsx                # Application entry point
├── router.tsx              # Route definitions
└── README.md               # This file
```

---

## 🎯 Pages Overview

### Authentication (4 pages)
- **LoginPage** - User login with Keycloak integration
- **RegisterPage** - New user registration
- **ProfilePage** - User profile view and edit
- **AccountSettingsPage** - Account preferences and settings

### Games (3 pages)
- **GamesListPage** - Browse available games with filters
- **GameDetailsPage** - Detailed game information, reviews, stats
- **GameAchievementsPage** - User achievements and progress

### Lobby (2 pages)
- **LobbyPage** - Matchmaking lobby, create/join matches
- **MatchStatusPage** - Real-time match status and player list

### Gameplay (2 pages)
- **GamePage** - Active gameplay interface
- **GameReplayPage** - Review past games with replay functionality

### Social (2 pages)
- **FriendsListPage** - Friends list with online status
- **FriendDetailsPage** - Friend profile and stats

### AI/ML (4 pages)
- **AIShowcasePage** - Showcase of AI features and capabilities
- **AIMonitoringPage** - Real-time AI model monitoring
- **ModelPredictionsPage** - View and analyze model predictions
- **DatasetManagementPage** - Manage training datasets

### Chatbot (2 pages)
- **ChatbotPage** - Interactive chatbot interface
- **RulesAssistantPage** - Game rules and assistance chatbot

### Admin (3 pages)
- **AdminDashboardPage** - Admin overview and analytics
- **AdminModelManagementPage** - Manage AI models (admin only)
- **AdminGameIntegrationGuidePage** - Developer integration guide

### Optional (2 pages)
- **RecommendationsPage** - Personalized game recommendations
- **GenericFrameworkDemoPage** - Framework demonstration page

**Total: 24 Pages**

---

## 🏗 Key Architectural Decisions

### 1. **Hybrid State Management**

**Decision:** Use React Context for global state (auth, user preferences) and React Query for server state.

**Rationale:**
- Context API is sufficient for infrequently changing global state
- React Query excels at server state with caching, background updates, and optimistic updates
- Avoids over-engineering with Redux when not needed
- Clear separation between client state and server state

**Implementation:**
```
Components → useContext(AuthContext) → Global State
Components → useCustomHook() → React Query → API
```

### 2. **3-Layer Data Flow Architecture**

**Decision:** Components → Custom Hooks → Service Layer

**Rationale:**
- **Components** focus only on UI rendering and user interaction
- **Custom Hooks** encapsulate data fetching logic and React Query integration
- **Service Layer** handles raw API calls with Axios

**Benefits:**
- Clear separation of concerns
- Easy to test each layer independently
- Reusable hooks across multiple components
- Centralized API configuration

**Example Flow:**
```
GamesListPage.tsx → useGames() hook → gameService.fetchGames() → Backend API
```

### 3. **Role-Based Access Control (RBAC) via JWT**

**Decision:** Use JWT tokens with role claims for authorization.

**Rationale:**
- Keycloak issues JWT tokens with user roles embedded
- Frontend reads roles from token to conditionally render UI
- Backend validates roles for actual security enforcement
- RouteGuard component protects routes based on roles

**Roles:**
- `user` - Standard player
- `admin` - Platform administrator
- `moderator` - Content moderator

### 4. **Session Persistence**

**Decision:** Persist authentication tokens in `localStorage` with secure practices.

**Rationale:**
- Maintains user session across browser refreshes
- Secure token storage with httpOnly cookies as alternative
- Automatic token refresh before expiration
- Clear token on logout

**Security Measures:**
- Never store sensitive data in localStorage
- Use secure, httpOnly cookies for production if possible
- Implement token rotation and refresh

### 5. **AI & ML Integration via REST APIs**

**Decision:** Integrate AI/ML models through REST API endpoints, not direct model embedding.

**Rationale:**
- Frontend remains lightweight
- Models can be updated independently
- Centralized model serving and monitoring
- Scalable architecture for heavy compute tasks

**Integration Points:**
- Game recommendations
- Player behavior analysis
- Real-time predictions during gameplay
- Dataset management for model training

### 6. **Protected Routing with RouteGuard**

**Decision:** Implement a `RouteGuard` component that wraps protected routes.

**Rationale:**
- Single source of truth for access control
- Prevents unauthorized access at routing level
- Redirects unauthenticated users to login
- Role-based route protection (e.g., admin-only routes)

**Usage:**
```tsx
<Route 
  path="/admin" 
  element={<RouteGuard roles={['admin']}><AdminPage /></RouteGuard>} 
/>
```

### 7. **Feature-Based Folder Organization**

**Decision:** Organize pages by feature/domain rather than by technical type.

**Rationale:**
- Related code stays together
- Easier to navigate and find components
- Scales better as app grows
- Reflects user-facing features

**Alternative (Not Used):** Technical organization (all pages in one folder)

### 8. **Emotion CSS-in-JS + MUI Theme**

**Decision:** Use Emotion for styling with MUI's theming system.

**Rationale:**
- Type-safe styles with TypeScript
- Dynamic theming (dark mode, brand colors)
- Component-scoped styles prevent CSS conflicts
- Access to theme tokens in all styles
- Co-location of styles with components

**Theming:**
- Centralized color palette
- Consistent spacing and typography
- Responsive breakpoints
- Component style overrides

---

## 🔐 Authentication Flow

1. User clicks "Login" → Redirects to Keycloak login page
2. User authenticates → Keycloak redirects back with authorization code
3. Frontend exchanges code for tokens (PKCE flow)
4. Store `access_token` and `refresh_token`
5. Include `access_token` in all API requests (via Axios interceptor)
6. Refresh token automatically when expired
7. Logout clears tokens and redirects to login

---

## 📡 Data Fetching Pattern

### Example: Fetching Games

**Service Layer** (`services/gameService.ts`):
```typescript
export const fetchGames = async (): Promise<Game[]> => {
  const response = await api.get('/games');
  return response.data;
};
```

**Hook Layer** (`hooks/useGames.ts`):
```typescript
export const useGames = () => {
  return useQuery({
    queryKey: ['games'],
    queryFn: fetchGames,
  });
};
```

**Component** (`pages/Games/GamesListPage.tsx`):
```typescript
const { data: games, isLoading, error } = useGames();
```

---

## 🎨 Styling Approach

- **Material-UI Components** - Use MUI components as base building blocks
- **Theme Customization** - Extend MUI theme with brand colors and spacing
- **Emotion CSS-in-JS** - For custom styles and overrides
- **Responsive Design** - Use MUI breakpoints for mobile-first design
- **Dark Mode Support** - Toggle between light and dark themes

---

## 🧪 Testing Strategy (To Be Implemented)

- **Unit Tests** - Jest + React Testing Library for components and hooks
- **Integration Tests** - Test data flow from hooks to services
- **E2E Tests** - Playwright/Cypress for critical user flows
- **Mock Service Worker (MSW)** - Mock API responses for testing

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 📦 Key Dependencies

```json
{
  "react": "^19.x",
  "typescript": "^5.x",
  "vite": "^5.x",
  "@mui/material": "^5.x",
  "@emotion/react": "^11.x",
  "@emotion/styled": "^11.x",
  "react-router-dom": "^7.x",
  "@tanstack/react-query": "^5.x",
  "axios": "^1.x",
  "keycloak-js": "^23.x"
}
```

---

## 🔧 Configuration Files (To Be Created)

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `package.json` - Dependencies and scripts
- `.env` - Environment variables (API URLs, Keycloak config)
- `eslint.config.js` - Linting rules
- `prettierrc` - Code formatting

---

## 🌐 Environment Variables

Create a `.env` file with:

```env
VITE_API_BASE_URL=http://localhost:8080/api
VITE_KEYCLOAK_URL=http://localhost:8180
VITE_KEYCLOAK_REALM=game-platform
VITE_KEYCLOAK_CLIENT_ID=game-platform-frontend
```

---

## 📝 Development Guidelines

### Component Creation
- Use functional components with hooks
- Always type props with TypeScript interfaces
- Extract reusable logic into custom hooks
- Keep components focused and single-purpose

### Naming Conventions
- **Components:** PascalCase (e.g., `LoginPage.tsx`)
- **Hooks:** camelCase with `use` prefix (e.g., `useGames.ts`)
- **Services:** camelCase with `Service` suffix (e.g., `gameService.ts`)
- **Types:** PascalCase (e.g., `Game`, `User`)

### Code Organization
- One component per file
- Co-locate component-specific styles
- Group related types in `model/` folder
- Keep services thin and focused

---

## 🎯 Future Enhancements

- **WebSocket Integration** - Real-time updates for lobbies and matches
- **Progressive Web App (PWA)** - Offline support and installability
- **Internationalization (i18n)** - Multi-language support
- **Analytics Integration** - User behavior tracking
- **Performance Monitoring** - Sentry or similar for error tracking
- **Storybook** - Component documentation and visual testing

---

## 👥 Contributing

Follow the established patterns and conventions. All code should be:
- Type-safe (no `any` types)
- Well-documented with JSDoc comments
- Tested with unit tests
- Reviewed before merging

---

## 📄 License

[Specify your license here]

---

**Last Updated:** December 2025  
**Version:** 1.0.0  
**Maintainers:** [Your Team]
