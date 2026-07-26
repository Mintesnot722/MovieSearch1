"use client";
import SearchBar from "./components/SearchBar";
import React, { JSX } from "react";
import { Movie } from "./types/Movies";
import { searchMovie } from "./services/tmdb";
import MovieCard from "./components/MovieCard";
export default function Home() {
  const [movieTitle, setMovieTitle] = React.useState<string>("");
  const [movies, setMovies] = React.useState<Movie[]>([]);
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [hasSearched, setHasSearched] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);

  const fetchMovies = async (title: string, page: number) => {
    setLoading(true);
    try {
      setError("");
      const movies = await searchMovie(title, page);
      setMovies(movies.results);
      setTotalPages(movies.total_pages);
      setHasSearched(true);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch movies. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (title?: string) => {
    const searchTerm = title ?? movieTitle;
    if (!searchTerm.trim()) {
      setError("Please enter a movie title.");
      return;
    }
    setPage(1);
    await fetchMovies(searchTerm, page);
  };
  const movieElement = movies.map(
    (movie): JSX.Element => <MovieCard key={movie.id} movie={movie} />,
  );
  return (
    <div>
      <SearchBar
        movieTitle={movieTitle}
        setMovieTitle={setMovieTitle}
        handleSearch={handleSearch}
        loading={loading}
      />
      {loading && <p className="pl-5 pt-5">Loading...</p>}
      {error && <p>{error}</p>}
      {hasSearched && !loading && !error && movies.length === 0 && (
        <p>No movies found.</p>
      )}
      <section className="grid grid-cols-4 place-items-center max-h-150 overflow-y-auto my-10">
        {movieElement}
      </section>
    </div>
  );
}
