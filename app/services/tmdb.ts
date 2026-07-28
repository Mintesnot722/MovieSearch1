import type {SearchResponse } from "@/app/types/Movies";
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

export const searchMovie = async (title: string,page:number): Promise<SearchResponse> => {
  if (!API_KEY) {
    throw new Error("TMDB API key is missing");
  }
  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(title)}&page=${page}`,
  );
  if (!res.ok) {
    throw new Error(`HTTP error: ${res.status}`);
  }
  const data: SearchResponse = await res.json();
  return data;
};
