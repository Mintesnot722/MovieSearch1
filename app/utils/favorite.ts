import type { Movie } from "../types/Movies";

const FAVMOVIES = "favMovie";

export const getFavorites = (): Movie[] => {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const favMovie: Movie[] = JSON.parse(
      localStorage.getItem(FAVMOVIES) ?? "[]",
    );

    return favMovie;
  } catch (error) {
    console.error("Failed to read favorites from localStorage:", error);

    return [];
  }
};

export const saveFavorites = (movies: Movie[]): void => {
  localStorage.setItem(FAVMOVIES, JSON.stringify(movies));
};
