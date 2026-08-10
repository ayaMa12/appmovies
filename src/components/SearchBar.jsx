import { useState, useEffect, useRef } from "react";
import { FaHeart, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { clearSearch, fetchSearchBar } from "../services/MovieAppSlice";
import { useDispatch, useSelector } from "react-redux";
 
export default function SearchBar({ input, setInput }) {
  const dispatch = useDispatch();
  const { loading, dataSearchBar } = useSelector(
    (state) => state.AppMovie,
  );
  const [showHistory, setShowHistory] = useState(false);
  const API_KEY = import.meta.env.VITE_API_KEY;

  // ================= Favorites State =================
  const [favoritesId, setFavoritesId] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) || [];
    } catch {
      return [];
    }
  });

  // ================= Search History State =================
  const [history, setHistory] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("searchHistory"));

      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  });

  // ================= Filter History While Typing =================
  const filteredHistory = input.trim()
    ? history.filter((item) => item.toLowerCase().includes(input.toLowerCase()))
    : history;

  // console.log("history", history);

  // ================= Delete Item From History =================
  const handleDelete = (index) => {
    const updated = history.filter((_, i) => i !== index);

    setHistory(updated);

    localStorage.setItem("searchHistory", JSON.stringify(updated));
  };

  // ================= Input Ref =================
  const ClickInput = useRef();

  // ================= Save Search To History =================
  const saveSearch = (title) => {
    if (!title.trim()) return;

    const updated = [
      title,
      ...history.filter((item) => item.toLowerCase() !== title.toLowerCase()),
    ].slice(0, 10);

    setHistory(updated);

    localStorage.setItem("searchHistory", JSON.stringify(updated));
  };

  // ================= Fetch Movies From API =================
  // async function fetchData(query, signal) {
  //   try {
  //     setLoading(true);

  //     const response = await axios.get(
  //       `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`,
  //       { signal },
  //     );

  //     setData(response.data.results);

  //   } catch (error) {
  //     if (!axios.isCancel(error)) console.log(error);
  //   } finally {
  //     setLoading(false);
  //   }
  // }

  // ================= Debounce Search =================
  useEffect(() => {
    const controller = new AbortController();

    const timer = setTimeout(() => {
      if (input.trim()) {
        dispatch(
          fetchSearchBar({
            query: input,
            signal: controller.signal,
            API_KEY,
          }),
        );
      }
      else {
  dispatch(clearSearch());
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
}, [input, dispatch, API_KEY]);
  // ================= History Dropdown Ref =================
  const historyRef = useRef(null);

  // ================= Close History When Clicking Outside =================
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (historyRef.current && !historyRef.current.contains(e.target)) {
        setShowHistory(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // ================= UI =================
  return (
    <div className="flex flex-col items-center gap-4 p-6 w-full relative">
      {/* ================= Search Input ================= */}
      <div className="flex items-center bg-slate-700 rounded-full px-4 py-2 w-full max-w-md shadow-md relative">
        <input
          onClick={(e) => {
            e.stopPropagation();
          }}
          type="text"
          ref={ClickInput}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => setShowHistory(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              saveSearch(input);
            }
          }}
          placeholder="Search movie..."
          className="bg-transparent outline-none text-white flex-1 px-2"
        />

        <FaSearch
          className="text-gray-300 cursor-pointer"
          onClick={() => {
            if (input.trim()) {
              saveSearch(input);
            }

            ClickInput.current?.focus();
          }}
        />
      </div>

      {/* ================= Search History Dropdown ================= */}
      {showHistory && filteredHistory.length > 0 && (
        <div
          ref={historyRef}
          className="h-[250px] overflow-auto w-full max-w-md bg-slate-800 text-white rounded-lg p-3 absolute top-[70px] z-50"
        >
          <p className="text-gray-400 text-sm mb-2">Recent searches</p>

          {filteredHistory.map((item, i) => (
            <ul key={i} className="cursor-pointer hover:text-blue-400 p-1">
              <li className="flex justify-between">
                <p
                  onClick={() => {
                    setInput(item);
                    setShowHistory(false);
                  }}
                >
                  🔍 {item}
                </p>

                <button
                  onClick={() => {
                    setShowHistory(false);
                    handleDelete(i);
                  }}
                  className="text-white text-2xl font-bold"
                >
                  ✕
                </button>
              </li>
            </ul>
          ))}
        </div>
      )}

      {/* ================= Loading State ================= */}
      {loading && <p className="text-gray-400 text-sm">Searching...</p>}

      {/* ================= Search Results ================= */}
      {dataSearchBar.length > 0 && (
        <div className="grid md:grid-cols-5 grid-cols-2 gap-4 w-full mt-4">
          {dataSearchBar.map((card) => (
            <Link key={card.id} to={`/movie-details/${card.id}`}>
              <div
                className="dark:Card w-full bg-slate-200 hover:shadow-md hover:-translate-y-2 transition-all duration-500 rounded-lg overflow-hidden"
                onClick={() => saveSearch(card.title)}
              >
                <img
                  className="w-full h-[350px] object-cover"
                  src={`https://image.tmdb.org/t/p/w500${card.poster_path}`}
                  alt={card.title}
                />

                <div className="p-2 flex flex-col gap-2">
                  <h2 className="font-bold">{card.title}</h2>

                  <p>⭐ {card.vote_average}</p>

                  {/* ================= Add / Remove Favorites ================= */}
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
                      className={`text-[20px] ${
                        favoritesId.includes(card.id)
                          ? "text-red-600"
                          : "text-gray-400"
                      }`}
                    />
                    Favorites
                  </p>

                  <p>{card.release_date}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* ================= No Results ================= */}
      {input && !loading && dataSearchBar.length === 0 && (
        <p className="text-gray-500 mt-4">No results found 💔</p>
      )}
    </div>
  );
}
