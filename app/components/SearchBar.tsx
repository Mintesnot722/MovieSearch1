const SearchBar = () => {
  return (
    <>
      <div className="flex justify-around items-center h-[10vh] ">
        <h1 className="text-2xl">Movie search</h1>
        <form action="" className="">
          <input
            type="text"
            className="h-8 w-64 pl-2 border rounded"
            placeholder="enter a movie title"
          />
          <button
            type="submit"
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
