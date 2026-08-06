"use client";
import type { JSX } from "react";
import MovieCard from "../components/MovieCard";
import type { Movie } from "../types/Movies";

import useFavorites from "../hooks/useFavorite";
import Link from "next/link";
const FavoritesPage = (): JSX.Element => {
  const { favorites } = useFavorites();
  const favElement = favorites.map((favorite: Movie): JSX.Element => {
    return <MovieCard key={favorite.id} movie={favorite} />;
  });

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5">
        <p className="text-xl">No favorite books yet!</p>
        <div>
          <Link href="/">
            <button className="bg-blue-600 text-white h-10 px-6 rounded flex items-center">
              Back
            </button>
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen px-4 py-5">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <p className="text-xl sm:text-2xl font-semibold">favorite books</p>
        <Link
          href="/"
          className=" bg-blue-600 text-white  h-10  px-6  rounded  flex  items-center"
        >
          Back
        </Link>
      </div>
      <div className="grid gap-6 place-items-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {favElement}
      </div>
    </div>
  );
};

export default FavoritesPage;
