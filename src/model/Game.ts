/**
 * Game model - TypeScript types for game entities
 */

export type Game = {
  id: number;
  name: string;
  description: string;
  imageUrl?: string;
  minPlayers: number;
  maxPlayers: number;
  difficulty?: 'EASY' | 'MEDIUM' | 'HARD';
  category?: string;
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
};

export type GameFilters = {
  category?: string;
  difficulty?: string;
  minPlayers?: number;
  maxPlayers?: number;
  searchQuery?: string;
};
