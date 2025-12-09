# Frontend Coding Standards — Extracted From Existing Codebase

**Version:** 1.0
**Last Updated:** December 2025
**Project:** Bandit Games Platform

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Architecture](#project-architecture)
4. [File & Folder Structure](#file--folder-structure)
5. [Naming Conventions](#naming-conventions)
6. [React Component Patterns](#react-component-patterns)
7. [TypeScript Conventions](#typescript-conventions)
8. [State Management](#state-management)
9. [Data Fetching & API Integration](#data-fetching--api-integration)
10. [Styling Conventions](#styling-conventions)
11. [Routing & Navigation](#routing--navigation)
12. [Authentication & Security](#authentication--security)
13. [Form Handling](#form-handling)
14. [Error Handling](#error-handling)
15. [Code Quality & Tooling](#code-quality--tooling)
16. [Testing](#testing)
17. [Component Templates](#component-templates)
18. [Do's and Don'ts](#dos-and-donts)
19. [Developer Checklist](#developer-checklist)

---

## 1. Project Overview

This is a **React 19+** TypeScript frontend application for a multi-armed bandit games platform. The application supports:
- Game browsing and selection
- Game details and information display
- Interactive gameplay
- User authentication and profiles
- Game statistics and tracking
- Social features and leaderboards

---

## 2. Technology Stack

### Core Framework
- **React:** 19.1.1 (with concurrent features)
- **React DOM:** 19.1.1
- **TypeScript:** 5.8.3

### Build & Development
- **Vite:** 7.1.9 (build tool and dev server)
- **ESLint:** 9.33.0 (with TypeScript and React plugins)
- **Node Version:** v19+

### State Management
- **TanStack React Query:** 5.89.0 (server state, caching)
- **React Context API** (authentication/security state)
- **localStorage** (basket persistence)
- **useState/useReducer** (local component state)

### Routing
- **React Router:** 7.9.1 (client-side routing)

### UI & Styling
- **Material-UI (MUI):** 7.3.2 (component library)
- **MUI Icons:** 7.3.2
- **Emotion:** 11.14.0, 11.14.1 (CSS-in-JS for MUI)
- **SASS (sass-embedded):** 1.92.1 (SCSS preprocessing)

### Forms
- **React Hook Form:** 7.63.0

### HTTP & API
- **Axios:** 1.12.2

### Authentication
- **Keycloak.js:** 26.2.1 (OAuth2/OIDC)
- **react-jwt:** 1.3.0 (JWT parsing)

### Maps
- **Leaflet:** 1.9.4
- **Mapbox GL:** 3.15.0
- **react-leaflet:** 5.0.0

### Utilities
- **dayjs:** 1.11.18 (date manipulation)

### Development
- **json-server:** 0.17.4 (mock backend)

---

## 3. Project Architecture

### Architecture Pattern

This codebase follows a **feature-based modular architecture** with clear separation of concerns:

```
Pages → Components → Hooks → Services → Models
  ↓         ↓          ↓         ↓         ↓
 Routes   UI Logic   Logic    API Calls  Types
```

### Architectural Principles

1. **Feature-Based Organization:** Code is organized by domain features (games, authentication, social, gameplay, etc.)
2. **Service Layer Pattern:** All API calls are abstracted into service modules
3. **Custom Hooks Layer:** Business logic is encapsulated in custom hooks
4. **Type-First Development:** TypeScript models define all data structures
5. **Component Composition:** Components are composed, not inherited
6. **Unidirectional Data Flow:** Props down, events up

---

## 4. File & Folder Structure

### Complete Structure

```
frontend-banditgames/
├── src/
│   ├── assets/                    # Static assets
│   │   ├── styles/
│   │   │   ├── components/        # Component-specific SCSS files (_componentName.scss)
│   │   │   └── pages/             # Page-specific SCSS files (_pageName.scss)
│   │   └── *.svg                  # SVG assets
│   │
│   ├── components/                # Reusable React components
│   │   ├── [feature]/             # Feature-scoped components (e.g., games/, social/, gameplay/)
│   │   └── [ComponentName].tsx    # Shared/global components
│   │
│   ├── config/                    # Application configuration
│   │   └── api.ts                 # API URLs, environment config
│   │
│   ├── context/                   # React Context providers
│   │   ├── [Name]Context.ts      # Type definitions for context
│   │   └── [Name]ContextProvider.tsx  # Context implementation
│   │
│   ├── hooks/                     # Custom React hooks
│   │   └── use[Feature].ts        # Custom hooks (e.g., useBasket.ts)
│   │
│   ├── model/                     # TypeScript type definitions
│   │   └── [entityName].ts        # Data models (e.g., Game.ts, User.ts)
│   │
│   ├── pages/                     # Page components (route destinations)
│   │   ├── [feature]/             # Feature-based page grouping
│   │   │   └── [PageName].tsx
│   │   └── [PageName].tsx         # Top-level pages
│   │
│   ├── services/                  # API service layer
│   │   ├── [feature]/
│   │   │   └── dataService.ts     # Feature API calls
│   │   └── [utility].ts           # Service utilities (e.g., auth.ts)
│   │
│   ├── themes/                    # MUI theming
│   │   ├── colors.ts              # Color palette definitions
│   │   └── theme.ts               # MUI theme configuration
│   │
│   ├── App.tsx                    # Root component with routing
│   ├── App.css                    # Root app styles
│   ├── index.css                  # Global styles (fonts, resets)
│   └── main.tsx                   # Entry point
│
├── public/                        # Static files served as-is
├── backend-mock/                  # Mock backend data (development)
│   └── data.json
├── package.json
├── tsconfig.json                  # Base TypeScript config
├── tsconfig.app.json              # App TypeScript config
├── tsconfig.node.json             # Build tools TypeScript config
├── vite.config.ts                 # Vite configuration
├── eslint.config.js               # ESLint configuration
└── index.html                     # HTML entry point
```

### Organization Rules

#### Components (`/src/components`)
- **Feature Folders:** Group related components (e.g., `checkout/`, `restaurant/`)
- **Shared Components:** Place at root level (e.g., `Header.tsx`, `Navigation.tsx`)
- **NO Atomic Design:** Don't use atoms/molecules/organisms pattern
- **Co-location:** Component-specific styles can live alongside component OR in `/assets/styles/components/`

#### Pages (`/src/pages`)
- **Feature Grouping:** Pages organized by feature domain
- **Naming:** `[FeatureName]Page.tsx` or `[FeatureName]DetailPage.tsx`
- **Purpose:** Pages compose components and hooks, contain minimal logic

#### Hooks (`/src/hooks`)
- **Naming:** `use[Feature].ts` (camelCase after 'use')
- **Purpose:** Encapsulate component logic, state management, data fetching

#### Services (`/src/services`)
- **Structure:** `[feature]/dataService.ts`
- **Purpose:** API calls, HTTP requests, backend communication
- **Exports:** Named functions (not default exports)

#### Models (`/src/model`)
- **Naming:** Lowercase with extension `.ts` (e.g., `restaurant.ts`, `dish.ts`)
- **Purpose:** TypeScript type definitions for domain entities
- **Export:** Use `export type` for types

#### Themes (`/src/themes`)
- **colors.ts:** Color palette organized by color name and scale (50-900)
- **theme.ts:** MUI theme configuration using colors

---

## 5. Naming Conventions

### Files

| Type | Convention | Example |
|------|------------|---------|
| **Components** | PascalCase with `.tsx` extension | `GameCard.tsx`, `PlayerCard.tsx` |
| **Pages** | PascalCase ending in `Page.tsx` | `GamesListPage.tsx`, `GameDetailsPage.tsx` |
| **Hooks** | camelCase starting with `use` | `useGames.ts`, `useGameplay.ts` |
| **Services** | camelCase | `dataService.ts`, `gameService.ts` |
| **Models** | PascalCase | `Game.ts`, `User.ts`, `Player.ts` |
| **Context** | PascalCase + Context/Provider | `SecurityContext.ts`, `SecurityContextProvider.tsx` |
| **SCSS Files** | Underscore prefix, camelCase | `_gameCard.scss`, `_gameplayPage.scss` |
| **Config** | lowercase | `api.ts`, `theme.ts` |

### Variables & Functions

| Type | Convention | Example |
|------|------------|---------|
| **Components** | PascalCase | `function GameCard() {}` |
| **Functions** | camelCase | `function getAllGames() {}`, `function startGame()` |
| **Variables** | camelCase | `const isLoading = true`, `const gameId = '123'` |
| **Constants** | camelCase (not SCREAMING_SNAKE_CASE) | `const queryClient = new QueryClient()` |
| **Types/Interfaces** | PascalCase | `type Restaurant = {}`, `interface HeaderProps {}` |
| **Boolean Variables** | Prefix with `is`, `has`, `should` | `isLoading`, `hasError`, `isOpen` |
| **Event Handlers** | Prefix with `handle` | `handleClick`, `handleSubmit`, `handleLogout` |
| **State Setters** | Prefix with `set` | `setIsOpen`, `setFirstName`, `setError` |

### CSS Classes (SCSS)

- **BEM Methodology:** Use Block Element Modifier pattern
- **Format:** `.block__element--modifier`
- **Example:**
  ```scss
  .restaurant-card { }
  .restaurant-card__image { }
  .restaurant-card__content { }
  .restaurant-card__name { }
  ```

---

## 6. React Component Patterns

### Component Types

#### 1. Functional Components ONLY
- ✅ **Use:** Functional components with hooks
- ❌ **Avoid:** Class components

```tsx
// ✅ CORRECT
export function GameCard({ game }: Props) {
    return <div>...</div>;
}

// ❌ INCORRECT - Don't use class components
export class GameCard extends Component { }
```

#### 2. Component Structure

**Standard Component File Structure:**

```tsx
// 1. Imports
import { useState } from "react";
import { Link } from "react-router";
import type { Game } from "../model/Game";
import "../styles/component.scss";

// 2. Type Definitions
type Props = {
    game: Game;
    onSelect?: (id: number) => void;
};

// 3. Component Function
export function GameCard({ game, onSelect }: Props) {
    // 3a. Hooks (in order: Context, State, Effects, Custom hooks)
    const [isHovered, setIsHovered] = useState(false);

    // 3b. Derived values
    const gameId = game.id;

    // 3c. Event handlers
    const handleClick = () => {
        onSelect?.(gameId);
    };

    // 3d. Early returns (loading/error states)
    if (!game) return null;

    // 3e. Main render
    return (
        <div className="game-card">
            {/* JSX */}
        </div>
    );
}
```

### Component Prop Patterns

#### Props Definition

```tsx
// ✅ CORRECT - Use type alias for props
type Props = {
    game: Game;
    onClose?: () => void;  // Optional props with ?
};

// ✅ ALSO CORRECT - Use interface for props
interface HeaderProps {
    onMenuClick: () => void;
}

// Pattern: Name interfaces as [ComponentName]Props
// Pattern: Name types simply as Props when scoped to file
```

#### Props Destructuring

```tsx
// ✅ CORRECT - Destructure in function signature
export function Button({ children, onClick, type = "button" }: Props) {
    return <button type={type} onClick={onClick}>{children}</button>;
}

// ❌ AVOID - Don't use props object
export function Button(props: Props) {
    return <button onClick={props.onClick}>{props.children}</button>;
}
```

#### Default Props

```tsx
// ✅ CORRECT - Use default parameters
export function FormInput({ type = "text", required = false, ...props }: Props) {
    return <input type={type} required={required} {...props} />;
}

// ❌ AVOID - Don't use defaultProps
FormInput.defaultProps = { type: "text" };
```

### Component Exports

```tsx
// ✅ CORRECT - Named export
export function GameCard({ game }: Props) { }

// ✅ ALSO CORRECT - Export at end
function GameCard({ game }: Props) { }
export { GameCard };

// ❌ AVOID - Default exports
export default GameCard;
```

### Hook Usage Order

```tsx
export function GameDetailsPage() {
    // 1. Context hooks
    const { isAuthenticated } = useContext(SecurityContext);

    // 2. Router hooks
    const navigate = useNavigate();
    const { id } = useParams();

    // 3. State hooks
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(false);

    // 4. Custom hooks
    const { game } = useGame(id);
    const { games } = useGames();

    // 5. Side effects
    useEffect(() => {
        // Effect logic
    }, []);

    // 6. Rest of component...
}
```

### Conditional Rendering

```tsx
// ✅ CORRECT - Early returns for loading/error states
if (isLoading) return <div>Loading...</div>;
if (isError) return <div>Error loading data.</div>;
if (!data) return null;

// ✅ CORRECT - Conditional rendering with &&
{isAuthenticated() && <UserMenu />}

// ✅ CORRECT - Ternary for alternates
{isOpen ? <CloseIcon /> : <OpenIcon />}

// ❌ AVOID - Complex nested ternaries
{condition1 ? (condition2 ? <A /> : <B />) : (condition3 ? <C /> : <D />)}
```

### React 19 Specifics

#### No Import React Needed

```tsx
// ✅ CORRECT - React 19 doesn't need React import for JSX
import { useState } from "react";

export function Component() {
    return <div>Hello</div>;
}

// ❌ OUTDATED - Don't import React unless using React namespace
import React from "react";
```

#### StrictMode Handling

```tsx
// Keycloak initialization with StrictMode protection (React 19)
const isKeycloakInitialized = useRef(false);

useEffect(() => {
    // Prevent double initialization in React 19 Strict Mode
    if (isKeycloakInitialized.current) return;
    isKeycloakInitialized.current = true;

    keycloak.init({ onLoad: 'check-sso' });
}, []);
```

---

## 7. TypeScript Conventions

### Configuration

- **Target:** ES2022 (modern JavaScript)
- **Module:** ESNext
- **Strict Mode:** Enabled (all strict checks on)
- **JSX:** react-jsx (no import React needed)
- **Module Resolution:** bundler (Vite-optimized)

### Type Definitions

#### Export Types with `type` keyword

```tsx
// ✅ CORRECT - Use export type for types
export type Game = {
    id: number;
    name: string;
    description: string;
};

export type Player = {
    id: number;
    username: string;
    score: number;
};
```

#### Type vs Interface

```tsx
// ✅ Use TYPE for data models
export type Game = {
    id: number;
    name: string;
};

// ✅ Use INTERFACE for component props
interface HeaderProps {
    onMenuClick: () => void;
}

// ✅ OR use TYPE for component props (both acceptable)
type Props = {
    game: Game;
};
```

### Importing Types

```tsx
// ✅ CORRECT - Use type imports
import type { Game } from "../model/Game";
import type { Player } from "../model/Player";

// Mixed imports
import { useState } from "react";
import type { User } from "../model/User";
```

### Type Annotations

#### Function Returns

```tsx
// ✅ EXPLICIT return types for service functions
export async function getAllGames(): Promise<Game[]> {
    const { data } = await axios.get<Game[]>("/games");
    return data;
}

// ✅ IMPLICIT return types for simple components (React infers JSX.Element)
export function Button({ children }: Props) {
    return <button>{children}</button>;
}
```

#### Async Functions

```tsx
// ✅ CORRECT - Promise return type
export async function createGame(game: Game): Promise<Game> {
    const { data } = await axios.post<Game>("/games", game);
    return data;
}
```

#### Optional Properties

```tsx
export type Game = {
    id: number;              // Required
    name: string;            // Required
    difficulty?: string;     // Optional
    isActive?: boolean;      // Optional
};
```

### Type Handling for Backend Inconsistencies

```tsx
// Backend returns IDs in different formats across endpoints
export type Dish = {
    dishId?: { uuid: string };  // Some endpoints
    id?: { uuid: string };      // Other endpoints
    name: string;
};

// Handle in hooks/components:
const dishId = (dish.dishId as any)?.uuid
    || (dish.id as any)?.uuid
    || (typeof dish.dishId === 'string' ? dish.dishId : '');
```

### Generic Types

```tsx
// ✅ React Query with generics
const { data: restaurants } = useQuery<Restaurant[]>({
    queryKey: ['restaurants'],
    queryFn: getAllRestaurants
});

// ✅ Axios with generics
const { data } = await axios.get<Restaurant[]>("/restaurants");
```

### Type Safety Rules

1. **Avoid `any`:** Use sparingly, only when backend types are truly unpredictable
2. **Prefer `unknown` over `any`** for error handling
3. **Use strict null checks:** Handle `null` and `undefined` explicitly
4. **No implicit any:** All variables should have types
5. **Use type guards:** Check types before using

```tsx
// ✅ CORRECT - Type guard
if (typeof dishId === 'string') {
    // Use dishId safely
}

// ✅ CORRECT - Nullish coalescing
const name = user?.name ?? 'Guest';
```

---

## 8. State Management

### State Management Strategy

| State Type | Solution | Use Case |
|------------|----------|----------|
| **Server State** | TanStack React Query | API responses, cached data |
| **Client State** | React useState | UI state, form inputs, toggles |
| **Persistent Client State** | localStorage + useState | Baskets, user preferences |
| **Global Auth State** | React Context | User authentication, roles |
| **URL State** | React Router | Route params, search params |

### Server State with React Query

#### Setup (App.tsx)

```tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            {/* App content */}
        </QueryClientProvider>
    );
}
```

#### Custom Hooks with React Query

```tsx
// Pattern: Wrap React Query in custom hooks
import { useQuery } from '@tanstack/react-query';
import { getAllGames } from '../services/gameService';

export function useGames() {
    const { isLoading, isError, data: games } = useQuery({
        queryKey: ['games'],
        queryFn: () => getAllGames()
    });

    return {
        isLoading,
        isError,
        games,
    };
}

// Usage in components
const { games, isLoading, isError } = useGames();
```

#### Query Key Conventions

```tsx
// Simple queries
queryKey: ['games']
queryKey: ['players']

// Queries with parameters
queryKey: ['game', id]
queryKey: ['gameDetails', id]

// Nested/scoped queries
queryKey: ['user', 'games']
```

#### Query Options

```tsx
// Disable retries for auth endpoints
const { data } = useQuery({
    queryKey: ['owner', 'restaurants'],
    queryFn: getRestaurantsByOwner,
    retry: false,  // Don't retry on 401/403
});
```

### Local State with useState

```tsx
// ✅ CORRECT - Descriptive names, appropriate initial values
const [isNavigationOpen, setIsNavigationOpen] = useState(false);
const [firstName, setFirstName] = useState("");
const [viewMode, setViewMode] = useState<"list" | "map">("list");
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
```

#### State Naming Conventions

- **Booleans:** `is`, `has`, `should` prefix (e.g., `isOpen`, `hasError`)
- **Setters:** `set` prefix matching state name (e.g., `setIsOpen`)
- **Arrays/Lists:** Plural names (e.g., `games`, `players`)
- **Objects:** Singular names (e.g., `game`, `player`)

### Persistent State with localStorage

```tsx
// Pattern: Initialize from localStorage, sync on changes
const [baskets, setBaskets] = useState<Record<string, Basket>>(() => {
    try {
        const stored = localStorage.getItem('baskets');
        return stored ? JSON.parse(stored) : {};
    } catch {
        return {};
    }
});

const saveBaskets = (newBaskets: Record<string, Basket>) => {
    setBaskets(newBaskets);
    localStorage.setItem('baskets', JSON.stringify(newBaskets));
};
```

### Global State with Context

#### Context Definition

```tsx
// SecurityContext.ts
import { createContext } from 'react';
import type { User } from '../model/user';

type SecurityContextType = {
    isInitialised: boolean;
    isAuthenticated: () => boolean;
    loggedInUser: User | undefined;
    login: (redirectUri?: string) => void;
    logout: () => void;
};

const SecurityContext = createContext<SecurityContextType>({
    isInitialised: false,
    isAuthenticated: () => false,
    loggedInUser: undefined,
    login: () => {},
    logout: () => {},
});

export default SecurityContext;
```

#### Context Provider

```tsx
// SecurityContextProvider.tsx
export default function SecurityContextProvider({ children }: PropsWithChildren) {
    const [loggedInUser, setLoggedInUser] = useState<User | undefined>(undefined);
    const [isInitialised, setIsInitialised] = useState(false);

    // ... provider logic

    return (
        <SecurityContext.Provider value={{
            isInitialised,
            isAuthenticated,
            loggedInUser,
            login,
            logout,
        }}>
            {children}
        </SecurityContext.Provider>
    );
}
```

#### Context Usage

```tsx
import { useContext } from 'react';
import SecurityContext from '../context/SecurityContext';

export function Component() {
    const { isAuthenticated, loggedInUser, logout } = useContext(SecurityContext);

    // Use context values
}
```

### Derived State

```tsx
// ✅ CORRECT - Calculate derived values, don't store in state
const totalPlayers = game
    ? game.players.length
    : 0;

const gameId = game.id;

// ❌ AVOID - Don't store derived values in state
const [totalPlayers, setTotalPlayers] = useState(0);
useEffect(() => {
    setTotalPlayers(game.players.length);
}, [game]);
```

---

## 9. Data Fetching & API Integration

### Service Layer Pattern

#### File Structure

```
services/
├── [feature]/
│   └── dataService.ts    # All API calls for this feature
├── auth.ts               # Auth utilities
└── api.ts                # Shared API config/utilities
```

#### Service File Template

```tsx
// services/game/gameService.ts
import axios from "axios";
import type { Game } from "../../model/Game";

// List/Get operations
export async function getAllGames(): Promise<Game[]> {
    const { data } = await axios.get<Game[]>("/games");
    return data;
}

export async function getGameById(id: number): Promise<Game> {
    const { data } = await axios.get<Game>(`/games/${id}`);
    return data;
}

// Create operations
export async function createGame(game: Game): Promise<Game> {
    const { data } = await axios.post<Game>("/games", game);
    return data;
}

// Update operations
export async function updateGame(id: number, updates: Partial<Game>): Promise<Game> {
    const { data } = await axios.put<Game>(`/games/${id}`, updates);
    return data;
}

// Delete operations
export async function deleteGame(id: number): Promise<void> {
    await axios.delete(`/games/${id}`);
}
```

### Axios Configuration

#### Global Setup (App.tsx)

```tsx
import axios from "axios";

// Set base URL globally
axios.defaults.baseURL = 'http://localhost:8080';

// Note: Auth headers are set dynamically via auth service
```

#### Auth Header Management

```tsx
// services/auth.ts
import axios from 'axios';

export function addAccessTokenToAuthHeader(token: string | undefined) {
    if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
        removeAccessTokenFromAuthHeader();
    }
}

export function removeAccessTokenFromAuthHeader() {
    delete axios.defaults.headers.common['Authorization'];
}
```

### Error Handling in Services

```tsx
// Pattern 1: Let errors bubble up
export async function getAllGames(): Promise<Game[]> {
    const { data } = await axios.get<Game[]>("/games");
    return data;
    // No try-catch, let components handle errors
}

// Pattern 2: Handle specific cases (404 = null)
export async function getGameSession(gameId: number): Promise<GameSession | null> {
    try {
        const { data } = await axios.get<GameSession>(`/api/sessions/${gameId}`);
        return data;
    } catch (error: any) {
        if (error.response?.status === 404) {
            return null; // No session exists yet
        }
        throw error; // Re-throw other errors
    }
}

// Pattern 3: Graceful degradation
export async function getUserGameHistory(): Promise<string | null> {
    try {
        const { data } = await axios.get<{ gameHistory: string }>("/user/game-history");
        return data.gameHistory || null;
    } catch (error: any) {
        if (error.response?.status === 404) {
            return null;
        }
        console.error("Error getting user game history:", error);
        return null;
    }
}
```

### API Response Typing

```tsx
// Generic responses
const { data } = await axios.get<Game[]>("/games");
const { data } = await axios.post<Game>("/games", payload);

// Nested responses (destructure in service)
type GameDetailsResponse = {
    game: Game;
    players: Player[];
};

export async function getGameDetails(id: number) {
    const { data } = await axios.get<GameDetailsResponse>(`/games/${id}`);
    return data; // Return entire response
}
```

### Request/Response Patterns

#### GET Requests

```tsx
// Simple GET
export async function getAllGames(): Promise<Game[]> {
    const { data } = await axios.get<Game[]>("/games");
    return data;
}

// GET with path parameter
export async function getGameById(id: number): Promise<Game> {
    const { data } = await axios.get<Game>(`/games/${id}`);
    return data;
}
```

#### POST Requests

```tsx
// POST with body
export async function joinGame(
    gameId: number,
    playerId: number,
    playerName: string
): Promise<GameSession> {
    const { data } = await axios.post<GameSession>(
        `/api/games/${gameId}/join`,
        { playerId, playerName }
    );
    return data;
}

// POST without body (actions)
export async function startGame(gameId: number): Promise<void> {
    await axios.post(`/games/${gameId}/start`);
}
```

#### DELETE Requests

```tsx
// DELETE with response
export async function leaveGame(
    gameId: number,
    playerId: number
): Promise<GameSession> {
    const { data } = await axios.delete<GameSession>(
        `/api/games/${gameId}/players/${playerId}`
    );
    return data;
}

// DELETE without response
export async function deleteGame(gameId: number): Promise<void> {
    await axios.delete(`/games/${gameId}`);
}
```

### Custom Hooks for Data Fetching

```tsx
// Pattern: Wrap services + React Query in custom hooks
export function useGames() {
    const { isLoading, isError, data: games } = useQuery({
        queryKey: ['games'],
        queryFn: () => getAllGames()
    });

    return { isLoading, isError, games };
}

// Hook with parameter
export function useGame(id: number) {
    const { isLoading, isError, data: game } = useQuery({
        queryKey: ['game', id],
        queryFn: () => getGameById(id),
    });

    return { isLoading, isError, game };
}

// Hook with complex state
export function useGameSession(gameId?: number) {
    const [sessions, setSessions] = useState<Record<number, GameSession>>(() => {
        // Initialize from localStorage
    });

    const session = gameId ? sessions[gameId] || null : null;

    const joinGame = async (playerId: number, playerName: string) => {
        // Service call + state update
    };

    return { session, joinGame, leaveGame, endSession };
}
```

---

## 10. Styling Conventions

### Styling Approach

This codebase uses a **hybrid styling approach:**

1. **Material-UI (MUI) components** with `sx` prop (CSS-in-JS via Emotion)
2. **SCSS modules** for custom components
3. **Global styles** in `index.css`

### MUI Styling with `sx` Prop

```tsx
// ✅ CORRECT - Use sx prop for MUI component styling
<Stack
    direction="row"
    sx={{
        p: 2,
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: 'background.paper',
        mb: { xs: '1rem', md: '3rem' },  // Responsive
    }}
>
    {/* Content */}
</Stack>

<Typography
    sx={{
        fontFamily: '"Playfair Display", serif',
        fontWeight: 700,
        fontSize: '1.8rem',
        color: '#817979',
    }}
>
    Title
</Typography>
```

#### sx Prop Conventions

- **Theme values:** Use theme keys when possible (`backgroundColor: 'background.paper'`)
- **Spacing:** Use MUI spacing scale (`p: 2`, `m: 3`, `mb: 1`)
- **Responsive:** Use object syntax for breakpoints (`{ xs: '1rem', md: '3rem' }`)
- **Colors:** Prefer theme colors, use hex for one-offs

### SCSS for Custom Components

#### File Organization

```
assets/styles/
├── components/
│   ├── _restaurantCard.scss
│   ├── _basketItem.scss
│   └── _viewToggle.scss
└── pages/
    ├── _checkoutPage.scss
    └── _restaurantListPage.scss
```

#### SCSS Naming: BEM Methodology

```scss
// Block
.game-card {
  display: flex;
  border: 1px solid #e8e8e8;

  // Element
  &__image {
    width: 150px;
    height: 170px;
    object-fit: cover;
  }

  &__content {
    padding: 0.8rem;
  }

  &__title {
    font-size: 1.1rem;
    font-weight: 600;
  }

  // Modifier
  &--featured {
    border-color: #ff6b6b;
  }

  // Pseudo-states
  &:hover {
    transform: translateY(-2px);
  }
}
```

#### SCSS Best Practices

```scss
// ✅ CORRECT - Use BEM nesting
.game-card {
  &__image { }
  &__content { }
}

// ✅ CORRECT - Use variables for repeated values
$card-border: 1px solid #e8e8e8;
$card-radius: 8px;

// ✅ CORRECT - Consistent units (rem, not px when possible)
font-size: 1.1rem;
padding: 0.8rem;

// ❌ AVOID - Deep nesting (max 3 levels)
.block {
  .element {
    .subelement {
      .subsubelement { } // Too deep!
    }
  }
}
```

### Import Styles in Components

```tsx
// Component-specific SCSS
import "../../assets/styles/components/_gameCard.scss";

// Page-specific SCSS
import "../../assets/styles/pages/_gamesListPage.scss";
```

### Global Styles (index.css)

```css
/* Font imports */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&display=swap');

#root {
    font-family: "Inter", sans-serif;
}
```

### MUI Theme Configuration

#### Color Palette (themes/colors.ts)

```tsx
// HSL format with scale 50-900
export const brand = {
    50: 'hsl(330, 100%, 97%)',
    100: 'hsl(330, 92%, 90%)',
    200: 'hsl(330, 94%, 80%)',
    300: 'hsl(330, 90%, 65%)',
    // ... 400-900
};

export const gray = {
    50: 'hsl(220, 35%, 97%)',
    // ... 100-900
};
```

#### Theme Setup (themes/theme.ts)

```tsx
import { alpha, createTheme } from "@mui/material";
import { brand, gray } from "./colors.ts";

export const theme = createTheme({
    palette: {
        primary: {
            light: brand[100],
            main: brand[300],
            dark: brand[500],
            contrastText: gray[900],
        },
        divider: alpha(gray[300], 0.3),
        background: {
            default: 'hsl(45, 60%, 98%)',
            paper: 'hsl(45, 50%, 95%)',
        },
        text: {
            primary: gray[900],
            secondary: gray[600],
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
});
```

#### Apply Theme (App.tsx)

```tsx
import { ThemeProvider, CssBaseline } from "@mui/material";
import { theme } from "./themes/theme.ts";

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />  {/* Normalize styles */}
            {/* App content */}
        </ThemeProvider>
    );
}
```

### When to Use Which Styling Approach

| Use Case | Approach | Example |
|----------|----------|---------|
| **MUI Components** | `sx` prop | `<Box sx={{ p: 2 }}>` |
| **Quick inline styles** | `sx` prop | `<Typography sx={{ color: 'red' }}>` |
| **Custom components** | SCSS with BEM | `.restaurant-card { }` |
| **Complex layouts** | SCSS + MUI Grid/Stack | Combination |
| **Responsive design** | `sx` with breakpoints | `sx={{ mb: { xs: 1, md: 3 } }}` |
| **Hover/transitions** | SCSS | `.card:hover { }` |
| **Theme colors** | `sx` with theme keys | `sx={{ bgcolor: 'background.paper' }}` |

---

## 11. Routing & Navigation

### React Router Setup

```tsx
// App.tsx
import { BrowserRouter, Route, Routes } from "react-router";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Routes here */}
            </Routes>
        </BrowserRouter>
    );
}
```

### Route Patterns

#### Public Routes

```tsx
<Route path="/" element={<HomePage />} />
<Route path="/sign-in" element={<SignInPage />} />
<Route path="/games" element={<GamesListPage />} />
<Route path="/games/:id" element={<GameDetailsPage />} />
<Route path="/play/:gameId" element={<GameplayPage />} />
<Route path="/leaderboard" element={<LeaderboardPage />} />
<Route path="/profile" element={<ProfilePage />} />
```

#### Protected Routes (with RouteGuard)

```tsx
<Route path="/admin/games" element={
    <RouteGuard>
        <AdminGamesPage />
    </RouteGuard>
} />

<Route path="/admin/games/create" element={
    <RouteGuard>
        <CreateGamePage />
    </RouteGuard>
} />

<Route path="/games/:gameId/manage" element={
    <RouteGuard>
        <GameManagementPage />
    </RouteGuard>
} />
```

### Route Organization

Group related routes with comments:

```tsx
<Routes>
    {/* Public */}
    <Route path="/" element={<HomePage />} />
    <Route path="/sign-in" element={<SignInPage />} />

    {/* Game Routes */}
    <Route path="/games" element={<GamesListPage />} />
    <Route path="/games/:id" element={<GameDetailsPage />} />

    {/* Gameplay & Social */}
    <Route path="/play/:gameId" element={<GameplayPage />} />
    <Route path="/leaderboard" element={<LeaderboardPage />} />

    {/* Admin Routes - Protected */}
    <Route path="/admin/games" element={<RouteGuard>...</RouteGuard>} />
</Routes>
```

### Navigation Components

#### Link Component

```tsx
import { Link } from "react-router";

// Simple link
<Link to="/games">Browse Games</Link>

// Link with styling
<Link
    to={`/games/${gameId}`}
    className="game-card__link"
    style={{ textDecoration: "none" }}
>
    {/* Content */}
</Link>

// MUI Link component integration
<Link to="/leaderboard" style={{ textDecoration: "none", color: "inherit" }}>
    <LeaderboardIcon />
</Link>
```

#### Programmatic Navigation

```tsx
import { useNavigate } from "react-router";

export function Component() {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/games");
    };

    const handleSubmit = async () => {
        // After operation
        navigate(`/play/${gameId}`);

        // With state
        navigate("/game-results", {
            state: { score: result.score, gameId: result.gameId }
        });
    };
}
```

#### Route Parameters

```tsx
import { useParams } from "react-router";

export function GameDetailsPage() {
    const { id } = useParams();  // From path="/games/:id"

    const { game } = useGame(Number(id));
}
```

### RouteGuard Component

```tsx
// components/RouteGuard.tsx
import { type PropsWithChildren, useContext, useEffect } from 'react';
import SecurityContext from '../context/SecurityContext.ts';

export function RouteGuard({ children }: PropsWithChildren) {
    const { isInitialised, isAuthenticated, login } = useContext(SecurityContext);

    useEffect(() => {
        if (isInitialised && !isAuthenticated()) {
            const redirectUri = window.location.href;
            login(redirectUri);
        }
    }, [isAuthenticated, login, isInitialised]);

    if (!isAuthenticated()) {
        return <div>Authenticating...</div>;
    }

    return children;
}
```

---

## 12. Authentication & Security

### Keycloak Integration

#### Configuration

```tsx
// context/SecurityContextProvider.tsx
import Keycloak from 'keycloak-js';

const keycloakConfig = {
    url: import.meta.env.VITE_KC_URL,
    realm: import.meta.env.VITE_KC_REALM,
    clientId: import.meta.env.VITE_KC_CLIENT_ID,
};

const keycloak: Keycloak = new Keycloak(keycloakConfig);
```

#### Initialization

```tsx
const isKeycloakInitialized = useRef(false);

useEffect(() => {
    // Prevent double initialization in React 19 Strict Mode
    if (isKeycloakInitialized.current) return;
    isKeycloakInitialized.current = true;

    keycloak.init({ onLoad: 'check-sso' });
}, []);
```

#### Event Handlers

```tsx
keycloak.onReady = () => {
    setIsInitialised(true);
};

keycloak.onAuthSuccess = () => {
    addAccessTokenToAuthHeader(keycloak.token);
    updateUserFromToken();
};

keycloak.onAuthLogout = () => {
    removeAccessTokenFromAuthHeader();
};

keycloak.onAuthError = () => {
    removeAccessTokenFromAuthHeader();
};

keycloak.onTokenExpired = () => {
    keycloak.updateToken(-1).then(function () {
        addAccessTokenToAuthHeader(keycloak.token);
        updateUserFromToken();
    });
};
```

#### Authentication Functions

```tsx
function login() {
    keycloak.login();
}

function logout() {
    keycloak.logout();
}

function isAuthenticated() {
    if (keycloak.token) return !isExpired(keycloak.token);
    else return false;
}
```

#### Extract User from Token

```tsx
import { isExpired } from 'react-jwt';

function updateUserFromToken() {
    if (!keycloak.idTokenParsed || !keycloak.tokenParsed) return;

    const name = keycloak.idTokenParsed.given_name;
    const realmRoles = keycloak.tokenParsed.realm_access?.roles ?? [];

    setLoggedInUser({
        name,
        roles: realmRoles,
    });
}
```

### Role-Based Access Control

```tsx
// Check user roles
const { loggedInUser } = useContext(SecurityContext);
const isOwner = loggedInUser?.roles?.includes('owner') ?? false;

// Conditional rendering
{isOwner && <OwnerDashboard />}

// Conditional menu items
{isAuthenticated() && isOwner && (
    <>
        <Divider />
        {ownerMenuItems.map(item => <MenuItem {...item} />)}
    </>
)}
```

### Protected Routes Pattern

```tsx
// Wrap protected pages with RouteGuard
<Route path="/owner/restaurants" element={
    <RouteGuard>
        <OwnerRestaurantsPage />
    </RouteGuard>
} />
```

### Environment Variables

```bash
# .env
VITE_BACKEND_URL=http://localhost:8080
VITE_KC_URL=http://localhost:8180
VITE_KC_REALM=keep-dishes-going
VITE_KC_CLIENT_ID=kdg-frontend
```

Access in code:

```tsx
const backendUrl = import.meta.env.VITE_BACKEND_URL;
const keycloakUrl = import.meta.env.VITE_KC_URL;
```

---

## 13. Form Handling

### Form Patterns

This codebase uses two form handling approaches:

1. **Uncontrolled with MUI components** (CheckoutPage)
2. **Custom form components** (checkout/Button, checkout/FormInput)

### Pattern 1: MUI Forms with useState

```tsx
export function CheckoutPage() {
    // State for each field
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");

    // Error state
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);

        try {
            const result = await checkout(restaurantId, {
                firstName,
                lastName,
                email,
                // ...
            });

            navigate("/order-confirmation", { state: { orderId: result.orderId } });
        } catch (err: any) {
            setError(err.response?.data?.error || "Failed to place order.");
            setSubmitting(false);
        }
    };

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <TextField
                fullWidth
                label="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
            />

            <Button
                type="submit"
                variant="contained"
                disabled={submitting}
            >
                {submitting ? <CircularProgress size={24} /> : "Submit"}
            </Button>
        </Box>
    );
}
```

### Pattern 2: Custom Form Components

```tsx
// components/checkout/FormInput.tsx
type Props = {
    placeholder: string;
    value: string;
    type?: string;
    onChange: (val: string) => void;
    required?: boolean;
};

export function FormInput({ placeholder, value, onChange, type = "text", required }: Props) {
    return (
        <input
            type={type}
            placeholder={placeholder}
            value={value}
            required={required}
            onChange={(e) => onChange(e.target.value)}
            className="form-input"
        />
    );
}

// Usage
<FormInput
    placeholder="Email"
    value={email}
    type="email"
    onChange={setEmail}
    required
/>
```

### Form State Management

```tsx
// ✅ Individual state for each field
const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [email, setEmail] = useState("");

// ✅ Form-wide states
const [submitting, setSubmitting] = useState(false);
const [error, setError] = useState<string | null>(null);
const [validationErrors, setValidationErrors] = useState<string[]>([]);
```

### Form Validation & Error Display

```tsx
// Display general error
{error && (
    <Alert severity="error" sx={{ mb: 3 }}>
        {error}
    </Alert>
)}

// Display multiple validation errors
{validationErrors.length > 0 && (
    <Alert severity="error" sx={{ mb: 3 }}>
        <Typography variant="subtitle2" gutterBottom>
            Please fix the following issues:
        </Typography>
        <ul>
            {validationErrors.map((err, i) => (
                <li key={i}>{err}</li>
            ))}
        </ul>
    </Alert>
)}
```

### Loading States in Forms

```tsx
// Button with loading state
<Button
    type="submit"
    variant="contained"
    disabled={submitting}
>
    {submitting ? <CircularProgress size={24} /> : "Place Order"}
</Button>

// Page-level loading
if (loading) {
    return (
        <Container sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
            <CircularProgress />
        </Container>
    );
}
```

### Form Layout Patterns

```tsx
// Two columns
<Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, mb: 2 }}>
    <TextField label="First Name" />
    <TextField label="Last Name" />
</Box>

// Street + Number (3:1 ratio)
<Box sx={{ display: "grid", gridTemplateColumns: "3fr 1fr", gap: 2, mb: 2 }}>
    <TextField label="Street Name" />
    <TextField label="Number" />
</Box>

// Postal + City (1:2 ratio)
<Box sx={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 2, mb: 2 }}>
    <TextField label="Postal Code" />
    <TextField label="City" />
</Box>
```

---

## 14. Error Handling

### Error Handling Patterns

#### 1. Component-Level Error Handling

```tsx
export function RestaurantListPage() {
    const { restaurants, isLoading, isError } = useRestaurants();

    // Early returns for error states
    if (isLoading) return <div>Loading restaurants...</div>;
    if (isError || !restaurants) return <div>Error loading restaurants.</div>;

    // Success state
    return <div>{/* Render restaurants */}</div>;
}
```

#### 2. Try-Catch in Async Operations

```tsx
const addDish = async (dish: Dish, quantity: number = 1) => {
    try {
        setLoading(true);
        const updatedBasket = await addItemToBasket(
            restaurantId,
            dishId,
            dish.name,
            dish.price,
            quantity
        );

        saveBaskets({ ...baskets, [restaurantId]: updatedBasket });
    } catch (error: any) {
        // Extract backend error message
        if (error.response?.data?.error) {
            throw new Error(error.response.data.error);
        }
        throw error;
    } finally {
        setLoading(false);
    }
};
```

#### 3. Service-Level Error Handling

```tsx
// Pattern: 404 returns null, others throw
export async function getBasket(restaurantId: string): Promise<Basket | null> {
    try {
        const { data } = await axios.get<Basket>(`/api/basket/${restaurantId}`);
        return data;
    } catch (error: any) {
        if (error.response?.status === 404) {
            return null;  // Expected case
        }
        throw error;  // Unexpected errors bubble up
    }
}

// Pattern: Graceful degradation with logging
export async function getOwnerRestaurantId(): Promise<string | null> {
    try {
        const { data } = await axios.get<{ restaurantId: string }>("/owner/restaurant-id");
        return data.restaurantId || null;
    } catch (error: any) {
        if (error.response?.status === 404) {
            return null;
        }
        console.error("Error getting owner restaurant ID:", error);
        return null;
    }
}
```

### Error State Display

```tsx
// Simple error message
{error && <Alert severity="error">{error}</Alert>}

// Error with retry action
{isError && (
    <Alert severity="error" action={
        <Button size="small" onClick={refetch}>
            Retry
        </Button>
    }>
        Failed to load data
    </Alert>
)}

// Form submission error
const [error, setError] = useState<string | null>(null);

const handleSubmit = async () => {
    setError(null);
    try {
        await submitForm();
    } catch (err: any) {
        setError(err.response?.data?.error || "Operation failed");
    }
};
```

### Console Logging

```tsx
// Use for debugging unexpected errors
catch (error) {
    console.error("Error refreshing basket:", error);
    // Optionally show user-facing message
}
```

---

## 15. Code Quality & Tooling

### TypeScript Configuration

**tsconfig.app.json** (main config for app code):

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "jsx": "react-jsx",

    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,

    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "noEmit": true
  }
}
```

**Key Rules:**
- **Strict mode enabled:** All strict checks on
- **No unused variables:** Catch dead code
- **No unused parameters:** Catch unnecessary function params
- **No fallthrough:** Catch missing breaks in switch

### ESLint Configuration

**eslint.config.js:**

```js
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config([
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
]);
```

**Plugins:**
- **typescript-eslint:** TypeScript-specific linting
- **eslint-plugin-react-hooks:** Enforce Rules of Hooks
- **eslint-plugin-react-refresh:** Vite HMR validation

### Vite Configuration

**vite.config.ts:**

```tsx
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
```

**Minimal, convention-based configuration.**

### NPM Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "backend-mock": "json-server --watch backend-mock/data.json --port 3001"
  }
}
```

**Usage:**
- `npm run dev` - Start development server
- `npm run build` - Type-check + build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build
- `npm run backend-mock` - Start mock API server

### Code Style Guidelines

#### Imports

```tsx
// ✅ CORRECT - Group and order imports
// 1. React
import { useState, useEffect } from "react";

// 2. Third-party libraries
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// 3. MUI
import { Box, Typography, Button } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

// 4. React Router
import { Link, useNavigate } from "react-router";

// 5. Local (absolute paths if configured, otherwise relative)
import type { Restaurant } from "../model/restaurant";
import { useBasket } from "../hooks/useBasket";
import "../styles/component.scss";
```

#### Comments

```tsx
// ✅ GOOD - Document complex logic
/**
 * useBasket hook - Manages baskets per restaurant
 * Each restaurant has its own basket identified by restaurantId
 * Baskets are stored in localStorage for persistence
 */
export function useBasket(restaurantId?: string) {
    // ...
}

// ✅ GOOD - Clarify non-obvious code
// Extract dishId - handle multiple formats (backend inconsistency)
const dishId = (dish.dishId as any)?.uuid || (dish.id as any)?.uuid;

// ✅ GOOD - Section comments in long components
// 1. Context hooks
const { isAuthenticated } = useContext(SecurityContext);

// 2. State hooks
const [firstName, setFirstName] = useState("");

// ❌ AVOID - Obvious comments
const [count, setCount] = useState(0); // State for count
```

#### Function Length

- **Keep functions focused:** One responsibility per function
- **Extract complex logic:** Into helper functions or custom hooks
- **Aim for < 50 lines** per function

#### Variable Names

```tsx
// ✅ CORRECT - Descriptive, meaningful names
const totalPrice = basket.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
const isAuthenticated = checkAuth();
const restaurantsByCity = groupBy(restaurants, 'city');

// ❌ AVOID - Single letters, abbreviations (except common ones: i, e, err)
const r = getRestaurant();
const tmp = calculate();
```

---

## 16. Testing

### Current State

**No tests found in codebase.**

### Recommended Testing Strategy (for future)

#### Testing Library Recommendations

```bash
# Unit/Integration Testing
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event

# E2E Testing
npm install --save-dev playwright
```

#### Suggested Test Structure

```
src/
├── components/
│   ├── RestaurantCard.tsx
│   └── RestaurantCard.test.tsx
├── hooks/
│   ├── useBasket.ts
│   └── useBasket.test.ts
└── services/
    ├── restaurant/
    │   ├── dataService.ts
    │   └── dataService.test.ts
```

#### Testing Patterns (for future implementation)

**Component Tests:**

```tsx
// RestaurantCard.test.tsx
import { render, screen } from '@testing-library/react';
import { RestaurantCard } from './RestaurantCard';

describe('RestaurantCard', () => {
    it('renders restaurant name and cuisine', () => {
        const mockRestaurant = {
            id: '1',
            name: 'Test Restaurant',
            cuisineType: 'Italian',
            // ...
        };

        render(<RestaurantCard restaurant={mockRestaurant} />);

        expect(screen.getByText('Test Restaurant')).toBeInTheDocument();
        expect(screen.getByText('Italian')).toBeInTheDocument();
    });
});
```

**Hook Tests:**

```tsx
// useBasket.test.ts
import { renderHook, act } from '@testing-library/react';
import { useBasket } from './useBasket';

describe('useBasket', () => {
    it('adds dish to basket', async () => {
        const { result } = renderHook(() => useBasket('restaurant-1'));

        await act(async () => {
            await result.current.addDish(mockDish, 1);
        });

        expect(result.current.basket.items).toHaveLength(1);
    });
});
```

---

## 17. Component Templates

### Basic Component Template

```tsx
// ComponentName.tsx
import type { SomeType } from "../model/someType";
import "./ComponentName.scss";

type Props = {
    data: SomeType;
    onAction?: (id: string) => void;
};

export function ComponentName({ data, onAction }: Props) {
    // Hooks
    const [state, setState] = useState(initialValue);

    // Derived values
    const derivedValue = computeFromData(data);

    // Event handlers
    const handleClick = () => {
        onAction?.(data.id);
    };

    // Early returns
    if (!data) return null;

    // Main render
    return (
        <div className="component-name">
            <h2>{data.name}</h2>
            <button onClick={handleClick}>Action</button>
        </div>
    );
}
```

### Page Component Template

```tsx
// FeatureListPage.tsx
import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { ComponentA } from "../../components/ComponentA";
import { ComponentB } from "../../components/ComponentB";
import { useFeatures } from "../../hooks/useFeatures";
import "../../assets/styles/pages/_featureListPage.scss";

export function FeatureListPage() {
    // Hooks
    const { features, isLoading, isError } = useFeatures();
    const [filter, setFilter] = useState("");

    // Early returns
    if (isLoading) return <div>Loading...</div>;
    if (isError) return <div>Error loading data.</div>;

    // Derived state
    const filteredFeatures = features.filter(f => f.name.includes(filter));

    return (
        <div className="feature-list-page">
            <Box display="flex" justifyContent="center" marginTop={-5}>
                <Typography variant="h4">Features</Typography>
            </Box>

            <ComponentA filter={filter} setFilter={setFilter} />

            <div>
                {filteredFeatures.map(feature => (
                    <ComponentB key={feature.id} feature={feature} />
                ))}
            </div>
        </div>
    );
}
```

### Custom Hook Template

```tsx
// useFeature.ts
import { useQuery } from '@tanstack/react-query';
import { getFeatures, getFeatureById } from '../services/feature/dataService';

// List hook
export function useFeatures() {
    const { isLoading, isError, data: features } = useQuery({
        queryKey: ['features'],
        queryFn: () => getFeatures()
    });

    return {
        isLoading,
        isError,
        features,
    };
}

// Single item hook
export function useFeature(id: string) {
    const { isLoading, isError, data: feature } = useQuery({
        queryKey: ['feature', id],
        queryFn: () => getFeatureById(id),
    });

    return {
        isLoading,
        isError,
        feature,
    };
}
```

### Service Template

```tsx
// services/feature/dataService.ts
import axios from "axios";
import type { Feature } from "../../model/feature";

export async function getFeatures(): Promise<Feature[]> {
    const { data } = await axios.get<Feature[]>("/features");
    return data;
}

export async function getFeatureById(id: string): Promise<Feature> {
    const { data } = await axios.get<Feature>(`/features/${id}`);
    return data;
}

export async function createFeature(feature: Feature): Promise<Feature> {
    const { data } = await axios.post<Feature>("/features", feature);
    return data;
}

export async function updateFeature(id: string, updates: Partial<Feature>): Promise<Feature> {
    const { data } = await axios.put<Feature>(`/features/${id}`, updates);
    return data;
}

export async function deleteFeature(id: string): Promise<void> {
    await axios.delete(`/features/${id}`);
}
```

### Model Template

```tsx
// model/feature.ts
import type { RelatedType } from './relatedType';

export type Feature = {
    id?: string;              // Optional: generated by backend
    name: string;             // Required
    description: string;      // Required
    relatedId: RelatedType;   // Related type
    isActive?: boolean;       // Optional
    createdAt?: string;       // Optional: ISO date string
};
```

---

## 18. Do's and Don'ts

### React Components

| ✅ DO | ❌ DON'T |
|-------|----------|
| Use functional components with hooks | Use class components |
| Destructure props in function signature | Use `props.something` throughout component |
| Use named exports | Use default exports |
| Keep components focused (single responsibility) | Create mega-components with hundreds of lines |
| Extract reusable logic into custom hooks | Duplicate logic across components |
| Use early returns for loading/error states | Nest conditionals deeply |
| Place hooks at top of component in consistent order | Call hooks conditionally |

### TypeScript

| ✅ DO | ❌ DON'T |
|-------|----------|
| Use `type` for data models | Overuse `interface` |
| Use `import type` for type imports | Mix type and value imports unnecessarily |
| Explicitly type function returns in services | Skip return types on exported functions |
| Enable strict mode | Use `any` everywhere |
| Use optional chaining (`?.`) | Access nested properties without null checks |
| Type component props | Use implicit `any` for props |

### State Management

| ✅ DO | ❌ DON'T |
|-------|----------|
| Use React Query for server state | Put API responses in useState |
| Use useState for UI state | Use Redux for simple local state |
| Persist with localStorage for basket/preferences | Store everything in memory |
| Use Context for auth/theme only | Use Context for frequently-changing data |
| Calculate derived values | Store derived values in state |
| Use custom hooks to encapsulate state logic | Repeat state management across components |

### Styling

| ✅ DO | ❌ DON'T |
|-------|----------|
| Use `sx` prop for MUI components | Write custom CSS for MUI components |
| Use SCSS with BEM for custom components | Use random class names |
| Use theme colors when possible | Hardcode colors everywhere |
| Use rem for sizes | Use px for everything |
| Keep nesting shallow (max 3 levels) | Nest selectors 5+ levels deep |
| Co-locate component styles | Put all styles in one global file |

### API & Services

| ✅ DO | ❌ DON'T |
|-------|----------|
| Organize services by feature | Have one giant API file |
| Use named exports for service functions | Use default exports |
| Let errors bubble up to components | Catch and suppress all errors |
| Type API responses | Trust backend types implicitly |
| Return null for 404s when appropriate | Throw errors for expected cases |
| Use async/await | Use .then().catch() chains |

### File Organization

| ✅ DO | ❌ DON'T |
|-------|----------|
| Group files by feature | Mix unrelated files |
| Use consistent naming (PascalCase for components) | Mix camelCase and PascalCase randomly |
| Keep one component per file | Put multiple components in one file |
| Co-locate related files | Scatter related files across folders |
| Use descriptive file names | Use abbreviations (e.g., `RCard.tsx`) |

---

## 19. Developer Checklist

### Before Starting a New Feature

- [ ] Understand the feature requirements
- [ ] Identify which domain(s) it belongs to (restaurant, dish, basket, etc.)
- [ ] Check if similar patterns exist in the codebase
- [ ] Determine if new models/types are needed
- [ ] Plan the component hierarchy

### Creating a New Component

- [ ] Use PascalCase for component name
- [ ] Place in appropriate folder (`components/` or `components/[feature]/`)
- [ ] Use functional component with hooks
- [ ] Define Props type (interface or type alias)
- [ ] Destructure props in function signature
- [ ] Use named export (not default)
- [ ] Import types with `import type`
- [ ] Group hooks in standard order (Context → Router → State → Custom → Effects)
- [ ] Handle loading and error states
- [ ] Add appropriate styling (MUI `sx` or SCSS)

### Creating a New Page

- [ ] Use naming pattern: `[Feature]Page.tsx` or `[Feature]DetailPage.tsx`
- [ ] Place in `/pages/[feature]/` or `/pages/`
- [ ] Import and compose existing components
- [ ] Use custom hooks for data fetching
- [ ] Handle loading, error, and empty states
- [ ] Add route in `App.tsx`
- [ ] Wrap with `RouteGuard` if authentication required

### Creating a Custom Hook

- [ ] Use naming pattern: `use[Feature].ts`
- [ ] Place in `/hooks/`
- [ ] Use React Query for server state when appropriate
- [ ] Return object with named properties (not array)
- [ ] Document complex hooks with comments
- [ ] Keep hooks focused (single responsibility)

### Creating a Service

- [ ] Create folder `/services/[feature]/`
- [ ] Name file `dataService.ts`
- [ ] Use named exports for functions
- [ ] Use async/await
- [ ] Type all function parameters and returns
- [ ] Use Axios with generics for responses
- [ ] Let errors bubble up (unless specific handling needed)
- [ ] Handle 404s appropriately (return null vs throw)

### Creating a Type/Model

- [ ] Use lowercase file name (e.g., `restaurant.ts`)
- [ ] Place in `/model/`
- [ ] Use `export type` (not `export interface`)
- [ ] Mark optional fields with `?`
- [ ] Import related types with `import type`
- [ ] Document fields if non-obvious

### Adding Routing

- [ ] Add route in `App.tsx` within `<Routes>`
- [ ] Use descriptive path (e.g., `/restaurants/:id`)
- [ ] Group with related routes (add comment)
- [ ] Wrap with `RouteGuard` for protected routes
- [ ] Use `useParams()` to access route parameters
- [ ] Use `useNavigate()` for programmatic navigation

### Styling a Component

- [ ] Decide: MUI `sx` prop or SCSS?
- [ ] For MUI components: use `sx` prop
- [ ] For custom components: create SCSS file in `/assets/styles/components/`
- [ ] Use BEM naming (`.block__element--modifier`)
- [ ] Use theme colors when possible
- [ ] Use rem for sizes (not px)
- [ ] Keep nesting shallow
- [ ] Make responsive with breakpoints if needed

### Before Committing

- [ ] Run `npm run lint` - Fix all linting errors
- [ ] Run `npm run build` - Ensure TypeScript compiles
- [ ] Test in browser - Verify functionality works
- [ ] Check console for errors/warnings
- [ ] Remove console.logs used for debugging
- [ ] Remove commented-out code
- [ ] Ensure no unused imports

### Code Review Checklist

- [ ] Follows naming conventions
- [ ] Uses TypeScript properly (no `any` abuse)
- [ ] Handles loading and error states
- [ ] No prop drilling (use Context or hooks)
- [ ] No duplicate code
- [ ] Components are focused and reusable
- [ ] Styles follow existing patterns
- [ ] API calls are in service layer
- [ ] Custom hooks used appropriately
- [ ] Code is readable and maintainable

---

## Summary: Key Principles

1. **Feature-Based Organization:** Group code by domain (restaurant, dish, basket)
2. **Type Safety First:** Use TypeScript strictly, type everything
3. **Hooks Over Classes:** Always use functional components with hooks
4. **React Query for Server State:** Don't put API responses in useState
5. **Service Layer for API:** All Axios calls in `/services/[feature]/dataService.ts`
6. **Custom Hooks for Logic:** Encapsulate reusable logic in hooks
7. **MUI + SCSS Hybrid:** Use `sx` for MUI, SCSS for custom components
8. **Named Exports:** Avoid default exports
9. **BEM for CSS:** Use Block Element Modifier methodology
10. **Context for Auth Only:** Don't overuse Context for everything

---

**This document reflects the actual patterns and conventions found in your existing codebase. Use it as a reference when building new features or onboarding new developers.**
