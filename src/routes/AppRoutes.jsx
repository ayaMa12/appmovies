import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import Home from "../pages/Home";

const Movies = lazy(() => import("../pages/Movies"));
const Favorites = lazy(() => import("../pages/Favorites"));
const MovieDetails = lazy(() => import("../pages/MovieDetails"));

export default function AppRoutes() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Movies */}
      <Route
        path="/movies"
        element={
          <Suspense fallback={<div>Loading...</div>}>
            <Movies />
          </Suspense>
        }
      />

      {/* Favorites */}
      <Route
        path="/favorites"
        element={
          <Suspense fallback={<div>Loading...</div>}>
            <Favorites />
          </Suspense>
        }
      />

      {/* Movie Details */}
      <Route
        path="/movie-details/:id"
        element={
          <Suspense fallback={<div>Loading...</div>}>
            <MovieDetails />
          </Suspense>
        }
      />
    </Routes>
  );
}