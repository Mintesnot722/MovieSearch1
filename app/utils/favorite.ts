import type { Movie } from "../types/Movies";

const FAVMOVIES = "favMovie";

export const getFavorites = (): Movie[] => {
    if (typeof window === "undefined") {
      return [];
    }
  const favMovie: Movie[] = JSON.parse(localStorage.getItem(FAVMOVIES) ?? "[]");

  return favMovie;
};

export const saveFavorites = (movies: Movie[]): void => {
  localStorage.setItem(FAVMOVIES, JSON.stringify(movies));
};
