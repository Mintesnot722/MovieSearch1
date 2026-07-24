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
      <div className="flex justify-around items-center h-[10vh] ">
        <h1 className="text-2xl">Movie search</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="h-8 w-64 pl-2 border rounded"
            placeholder="enter a movie title"
            value={movieTitle}
            onChange={(e) => setMovieTitle(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="h-8 rounded bg-black text-white w-16"
          >
            Search
          </button>
        </form>
      </div>
      <hr />
    </>
  );
};

export default SearchBar;
