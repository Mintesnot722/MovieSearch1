"use client";
import React from "react";
import FavoritesContext from "../context/favoriteContext";

const useFavorites = () => {
  const context = React.useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }

  return context;
};

export default useFavorites;
