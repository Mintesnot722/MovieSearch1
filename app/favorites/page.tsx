"use client";
import type { JSX } from "react";
import MovieCard from "../components/MovieCard";
import type { Movie } from "../types/Movies";

import useFavorites from "../hooks/useFavorite";
import Link from "next/link";
const FavoritesPage = (): JSX.Element => {
  const { favorites, removeFavorite } = useFavorites();
  const favElement = favorites.map((favorite: Movie): JSX.Element => {
    return (
      <MovieCard key={favorite.id} movie={favorite} onRemove={removeFavorite} />
    );
  });

  if (favorites.length === 0) {
    return (
      <div className="flex justify-around pt-5">
        <p>No favorite books yet!</p>;
        <div>
          <button className="bg-blue-600 h-10 w-24 rounded ml-1">
            <Link href="/">Back</Link>
          </button>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className="flex justify-around my-5">
        <p className="text-2xl ">favorite books</p>
        <button className="bg-blue-600 h-10 w-24 rounded ml-1">
          <Link href="/">Back</Link>
        </button>
      </div>
      <div className="grid grid-cols-4 place-items-center max-h-150 overflow-y-auto">
        {favElement}
      </div>
    </>
  );
};

export default FavoritesPage;
