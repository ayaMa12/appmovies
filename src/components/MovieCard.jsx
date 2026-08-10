import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Loader from "./loader";
import { FaHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
// 1. تأكد من استيراد الـ Thunk من مسار ملف السلايس الصحيح لديك
import {
  fetchDataMovieCard,
  fetchDataMovieCardgenre,
} from "../services/MovieAppSlice";
// import axios from "axios";

export function MovieCard() {
  const API_KEY = import.meta.env.VITE_API_KEY;
  const dispatch = useDispatch();

  // تأكد أن الاسم state.AppMovie مطابق للاسم المكتوب في الـ Store لديك
  const { data, loading, typeMoviegenre } = useSelector(
    (state) => state.AppMovie,
  );

  const [classification, setClassification] = useState("popular");
  const [selectedGenre, setSelectedGenre] = useState(null);

  const [favoritesId, setFavoritesId] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });
  // const p1 = axios.get("/movie/1");
  //    console.log(p1);
  // ================= Effects =================
  useEffect(() => {
    // 2. تمرير البيانات كـ Object واحد للـ dispatch
    dispatch(
      fetchDataMovieCard({
        type: classification,
        genreId: selectedGenre,
        API_KEY,
      }),
    );
  }, [classification, selectedGenre, dispatch, API_KEY]);
  useEffect(() => {
    dispatch(fetchDataMovieCardgenre({ API_KEY }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {/* Genres */}
      <div className="flex flex-wrap gap-2 justify-center my-4">
        {typeMoviegenre.map((g) => (
          <button
            key={g.id}
            onClick={() => setSelectedGenre(g.id)}
            className={`px-3 py-1 m-1 rounded ${
              selectedGenre === g.id ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            {g.name}
          </button>
        ))}
      </div>

      {/* Classification */}
      <div className="flex gap-4 my-5 flex-wrap justify-center">
        {["popular", "top_rated", "now_playing"].map((type) => (
          <button
            key={type}
            onClick={() => {
              setClassification(type);
              setSelectedGenre(null);
            }}
            className={
              classification === type
                ? "px-4 py-2 bg-blue-600 text-white rounded"
                : "px-4 py-2 border border-black dark:border-white dark:text-white text-black rounded"
            }
          >
            {type.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* Movies */}
      {loading ? (
        <Loader />
      ) : (
        <div className="w-full px-4 mt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {data &&
              data.map((card, index) => {
                const isFav = favoritesId.includes(card.id);

                return (
                  <Link key={card.id} to={`/movie-details/${card.id}`}>
                    <div className="dark:Card bg-slate-200 hover:shadow-md hover:-translate-y-2 transition-all duration-500 rounded-lg overflow-hidden ">
                      <img
                        className="w-full h-[350px] object-fill"
                        src={`https://image.tmdb.org/t/p/w342${card.poster_path}`}
                        alt={card.title}
                        loading={index === 0 ? "eager" : "lazy"}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        width={342}
                        height={513}
                      />
                      <div className="p-3 flex flex-col gap-2">
                        <h2 className="font-bold line-clamp-2 min-h-[48px]">
                          {card.title}
                        </h2>
                        <p>⭐ {card.vote_average}</p>
                        <p
                          className="flex items-center gap-3 cursor-pointer"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();

                            setFavoritesId((prev) => {
                              const updated = prev.includes(card.id)
                                ? prev.filter((id) => id !== card.id)
                                : [...prev, card.id];
                              localStorage.setItem(
                                "favorites",
                                JSON.stringify(updated),
                              );
                              return updated;
                            });
                          }}
                        >
                          <FaHeart
                            className={`text-[20px] transition ${
                              isFav
                                ? "text-red-600 scale-110"
                                : "text-gray-400 hover:text-red-500"
                            }`}
                          />
                          Favorites
                        </p>
                        <p>{card.release_date}</p>
                      </div>
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
      )}
    </>
  );
}
