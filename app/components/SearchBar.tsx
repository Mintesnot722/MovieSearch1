import Link from "next/link";
import { SearchBarProps } from "../types/SearchBarProps";

const SearchBar = ({
  movieTitle,
  setMovieTitle,
  handleSearch,
  loading,
}: SearchBarProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent page refresh
    handleSearch();
  };
  return (
    <>
      <div className="min-h-[10vh] flex flex-col sm:flex-row justify-center sm:justify-around items-center gap-3 px-4 py-3 ">
        <h1 className="text-xl sm:text-2xl font-semibold">Movie search</h1>
        <form onSubmit={handleSubmit} className="flex w-full sm:w-auto">
          <input
            type="text"
            className="h-8 flex-1 sm:w-64 pl-2 border rounded-l"
            placeholder="enter a movie title"
            value={movieTitle}
            onChange={(e) => setMovieTitle(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className=" h-8 px-4 rounded-r bg-black text-white"
          >
            Search
          </button>
        </form>
        <Link href="/favorites">
          <button className="bg-blue-600 h-8 px-5 rounded text-white flex items-center">
            Favorites
          </button>
        </Link>
      </div>
      <hr />
    </>
  );
};

export default SearchBar;
