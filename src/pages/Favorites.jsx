import { useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import Loader from "../components/loader";
import { fetchFavorites, filterFavoriat } from "../services/MovieAppSlice";
import { useDispatch, useSelector } from "react-redux";

export default function Favorites() {
  const dispatch = useDispatch();
  const { loading, FavoritesMovie } = useSelector((state) => state.AppMovie);

  const API_KEY = import.meta.env.VITE_API_KEY;

  const getFavoritesFromStorage = () => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  };

  useEffect(() => {
    dispatch(fetchFavorites({ API_KEY }));
  }, [dispatch, API_KEY]);

  const removeFavorite = (id) => {
    const stored = getFavoritesFromStorage();

    const updated = stored.filter((item) => item !== id);

    localStorage.setItem("favorites", JSON.stringify(updated));
    dispatch(filterFavoriat(id));
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="grid grid-cols-1 mt-[100px] sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6 p-6   ">
      {FavoritesMovie.length === 0 ? (
        <div className="col-span-full flex items-center justify-center min-h-[60vh] text-xl text-gray-500    h-[77vh]  dark:text-gray-300">
          💔 No favorites yet
        </div>
      ) : (
        FavoritesMovie.map((card, index) => (
          <Link key={card.id} to={`/movie-details/${card.id}`}>
            <div className="dark:Card  bg-slate-200 rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-500 h-full">
              <img
                className="w-full h-[350px] object-fill"
                src={`https://image.tmdb.org/t/p/w342${card.poster_path}`}
                alt={card.title}
                width={342}
                height={513}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
              <div className="p-4 flex flex-col gap-3">
                <h2 className="font-bold text-lg line-clamp-2 min-h-[56px]">
                  {card.title}
                </h2>

                <p className="text-yellow-500 font-semibold">
                  ⭐ {card.vote_average}
                </p>

                {/* Remove Favorite */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    removeFavorite(card.id);
                  }}
                  className="flex items-center gap-2 text-red-600 hover:text-red-800 transition"
                >
                  <FaHeart className="text-[20px]" />
                  Remove
                </button>

                <p className="text-gray-700 dark:text-gray-500">
                  {card.release_date}
                </p>
              </div>
            </div>
          </Link>
        ))
      )}
    </div>
  );
}
