"use client";
import React, { createContext } from "react";
import { getFavorites, saveFavorites } from "../utils/favorite";
import type { Movie } from "../types/Movies";

type FavoritesContextType = {
  favorites: Movie[];
  addFavorite: (movie: Movie) => void;
  removeFavorite: (movie: Movie) => void;
  isFavorite: (movie: Movie) => boolean;
};

const FavoritesContext = createContext<FavoritesContextType | null>(null);

export const FavoritesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {

  const [favorites, setFavorites] = React.useState<Movie[]>([]);
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFavorites(getFavorites());
  }, []);

  const addFavorite = (movie: Movie): void => {
    const exists = favorites.some((favorite) => favorite.id === movie.id);

    if (!exists) {
      const updatedFavorites = [...favorites, movie];

      setFavorites(updatedFavorites);
      saveFavorites(updatedFavorites);
    }
  };

  const removeFavorite = (movie: Movie): void => {
    const updatedFavorites = favorites.filter(
      (favorite) => favorite.id !== movie.id,
    );

    setFavorites(updatedFavorites);
    saveFavorites(updatedFavorites);
  };

  const isFavorite = (movie: Movie): boolean => {
    return favorites.some((favorite) => favorite.id === movie.id);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export default FavoritesContext;
