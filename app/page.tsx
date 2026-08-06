"use client";
import SearchBar from "./components/SearchBar";
import React, { JSX } from "react";
import { Movie } from "./types/Movies";
import { searchMovie } from "./services/tmdb";
import MovieCard from "./components/MovieCard";
import Pagination from "./components/Pagination";
export default function Home() {
  const [movieTitle, setMovieTitle] = React.useState<string>("");
  const [movies, setMovies] = React.useState<Movie[]>([]);
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [hasSearched, setHasSearched] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  const [searchQuery, setSearchQuery] = React.useState("");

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
    setSearchQuery(searchTerm);
    setPage(1);
    await fetchMovies(searchTerm, 1);
  };
  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    fetchMovies(searchQuery, newPage);
  };
  const movieElement = movies.map(
    (movie): JSX.Element => <MovieCard key={movie.id} movie={movie} />,
  );
  return (
    <div className="min-h-screen flex flex-col">
      <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md min-h-[10vh] flex items-center justify-center">
        <SearchBar
          movieTitle={movieTitle}
          setMovieTitle={setMovieTitle}
          handleSearch={handleSearch}
          loading={loading}
        />
        <div className="absolute top-full left-0 w-full px-4">
          {loading && <p className="pl-5 pt-5">Loading...</p>}
          {error && <p>{error}</p>}
          {hasSearched && !loading && !error && movies.length === 0 && (
            <p>No movies found.</p>
          )}
        </div>
      </header>

      <main className="flex-1 pt-[12vh] px-4 grid gap-6 place-items-center overflow-y-auto grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {movieElement}
      </main>
      <footer className="min-h-[5vh] flex justify-center items-center">
        {hasSearched && movies.length > 0 && totalPages > 1 && (
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
      </footer>
    </div>
  );
}
