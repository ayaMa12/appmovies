import { memo } from "react";
import { useNavigate } from "react-router-dom";
 
  function Home() {
  console.log("HOME RENDER");

  const navigate = useNavigate();

  return (
    <section className="flex flex-col items-center justify-center min-h-screen text-center px-4">
      {" "}
      <h1
        className="text-5xl md:text-7xl font-bold dark:text-white"
        style={{ contentVisibility: "auto" }}
      >
        Discover Movies
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
        Explore trending movies, search your favorites, and build your personal
        watchlist.
      </p>
      <button
        onClick={() => navigate("/movies")}
        className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Browse Movies
      </button>
    </section>
  );
}
export default memo(Home);