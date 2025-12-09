/**
 * Game Service - API calls related to games
 * Handles all game-related HTTP requests
 */

import api from './api';
import type { Game } from '../model/Game';

/**
 * Fetch all available games from the backend
 * Endpoint: GET /all-games
 */
export const fetchAllGames = async (): Promise<Game[]> => {
  const response = await api.get<Game[]>('/all-games');
  return response.data;
};

/**
 * Fetch a single game by ID
 * Endpoint: GET /games/:id
 */
export const fetchGameById = async (id: number): Promise<Game> => {
  const response = await api.get<Game>(`/games/${id}`);
  return response.data;
};

/**
 * Search games by query
 * Endpoint: GET /games/search?q=query
 */
export const searchGames = async (query: string): Promise<Game[]> => {
  const response = await api.get<Game[]>(`/games/search`, {
    params: { q: query },
  });
  return response.data;
};
