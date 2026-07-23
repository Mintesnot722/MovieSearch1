import SearchBar from "./components/SearchBar";
import React from "react";
import { Movie } from "./types/Movies";
import { searchMovie } from "./services/tmdb";
export default function Home() {
    const [movieTitle, SetMovieTitle] = React.useState<string>("");
  const [movies, SetMovies] = React.useState<Movie[]>([]);
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const handleSearch = async (title?: string) => {
    const searchTerm = title ?? movieTitle;
    if (!searchTerm.trim()) {
      setError("Please enter a movie title.");
      return;
    }
    setLoading(true);
    try {
      setError("");
      const movies = await searchMovie(searchTerm);
      SetMovies(movies);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch movies. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="">
      <SearchBar
        movieTitle={movieTitle}
        setMovieTitle={SetMovieTitle}
        handleSearch={handleSearch}
        loading={loading}
      />
    </div>
  );
}
