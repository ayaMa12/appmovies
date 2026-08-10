import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/loader";
import { useDispatch, useSelector } from "react-redux";
import { fetchMovieDetails } from "../services/MovieAppSlice";

export default function MovieDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    movieDetails: movie,
    cast,
    trailer,
  } = useSelector((state) => state.AppMovie);

  const [openTrailer, setOpenTrailer] = useState(false);
  const API_KEY = import.meta.env.VITE_API_KEY;
  // يجلب كل التفاصيل عن الفيلم
  // async function getMovieDetails() {
  //   try {
  //     const response = await axios.get(
  //       `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`,
  //     );

  //     setMovie(response.data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }
  // يجلب الممثلين المشتركين في الفيلم
  // async function getMovieCredits() {
  //   try {
  //     const response = await axios.get(
  //       `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`,
  //     );

  //     setCast(response.data.cast);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }
  //(YouTube) يحفظ فيديو التريلر
  // async function getMovieTrailer() {
  //   try {
  //     const response = await axios.get(
  //       `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`,
  //     );

  //     const officialTrailer = response.data.results.find(
  //       (video) => video.type === "Trailer" && video.site === "YouTube",
  //     );
  //     console.log(response.data.results);
  //     console.log("Trailer =>", officialTrailer);
  //     setTrailer(officialTrailer);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }
  useEffect(() => {
    dispatch(fetchMovieDetails({ id, API_KEY }));
  }, [dispatch, id, API_KEY]);
  if (!movie) return <Loader />;

  return (
    <div className="min-h-screen flex flex-col  mt-[100px] items-center bg-slate-100 dark:bg-gray-900 p-6 gap-6">
      {/* Movie Card */}
      <div className="w-full max-w-3xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="relative">
          <img
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt={movie.title}
            className="w-full h-[500px] object-cover"
          />

          <button
            onClick={() => setOpenTrailer(true)}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
               w-20 h-20 rounded-full bg-red-600 text-white text-3xl
               flex items-center justify-center hover:scale-110 transition"
          >
            ▶
          </button>
        </div>
        <div className="p-5 flex flex-col gap-3">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
            {movie.title}
          </h2>

          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            {movie.overview}
          </p>

          <div className="flex items-center justify-between mt-3">
            <p className="text-yellow-500 font-semibold text-lg">
              ⭐ {movie.vote_average}
            </p>

            <p className="text-gray-500 dark:text-gray-400">
              {movie.release_date}
            </p>
          </div>
        </div>
      </div>

      {/* Cast Section */}
      <div className="w-full max-w-3xl">
        <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">
          Cast
        </h3>

        <div className="flex gap-4 overflow-x-auto pb-2">
          {cast.slice(0, 10).map((actor) => (
            <div key={actor.cast_id} className="min-w-[120px] text-center">
              <img
                className="w-[100px] h-[100px]  cursor-pointer object-cover rounded-full mx-auto"
                src={
                  actor.profile_path
                    ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
                    : "/user.png"
                }
                alt={actor.name}
              />

              <p className="text-sm mt-2 text-gray-800 dark:text-white">
                {actor.name}
              </p>

              <p className="text-xs text-gray-500">{actor.character}</p>
            </div>
          ))}
        </div>
      </div>
      {/* trailer */}
      {openTrailer && trailer && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
          onClick={() => setOpenTrailer(false)}
        >
          <div
            className="relative w-[95%] md:w-[80%] lg:w-[70%]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpenTrailer(false)}
              className="absolute -top-12 right-0 text-white text-4xl font-bold"
            >
              ✕
            </button>

            <iframe
              className="w-full rounded-xl"
              height="500"
              // هو اللي بجيب منه الفيديو من علي اليوتيوب:key
              src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
              title="Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
