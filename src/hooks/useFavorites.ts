import { useState, useEffect } from "react";

interface UseFavoritesReturn {
  favorites: Set<number>;
  toggleFavorite: (id: number) => void;
  isFavorite: (id: number) => boolean;
}

const STORAGE_KEY = "catalog-favorites";

export const useFavorites = (): UseFavoritesReturn => {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(STORAGE_KEY);
      if (storedFavorites) {
        const parsedFavorites = JSON.parse(storedFavorites);
        if (Array.isArray(parsedFavorites)) {
          setFavorites(new Set(parsedFavorites));
        }
      }
    } catch (error) {
      console.warn("Failed to load favorites from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    try {
      if (favorites.size > 0) {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(Array.from(favorites))
        );
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (error) {
      console.warn("Failed to save favorites to localStorage:", error);
    }
  }, [favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites((prevFavorites) => {
      const newFavorites = new Set(prevFavorites);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const isFavorite = (id: number): boolean => {
    return favorites.has(id);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
};
