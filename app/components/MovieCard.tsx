import Image from "next/image";
import { Movie } from "../types/Movies";
import useFavorites from "../hooks/useFavorite";
type MovieCardProps = {
  movie: Movie;
  onRemove?: (movie: Movie) => void;
};
const MovieCard = ({ movie, onRemove }: MovieCardProps) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorites = isFavorite(movie);
  const handleFavorite = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();

    if (onRemove) {
      onRemove(movie);
    }
    if (favorites) {
      removeFavorite(movie);
    } else {
      addFavorite(movie);
    }
  };
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "/placeholder.png";
  return (
    <div className="w-60 h-96 border my-3 ">
      <Image
        src={posterUrl}
        width={192}
        height={288}
        className="mx-auto mt-3 "
        alt={movie.title}
      />
      <div className="pl-5 capitalize font-bold">
        <p>
          title:
          {movie.title.length > 20
            ? movie.title.slice(0, 20) + "..."
            : movie.title}
        </p>
        <p>year: {movie.release_date || "N/A"} </p>
        <div className="flex justify-between">
          <p>rating: {movie.vote_average || "N/A"}</p>
          <button className="bg-black mr-3" onClick={handleFavorite}>
            {favorites ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
