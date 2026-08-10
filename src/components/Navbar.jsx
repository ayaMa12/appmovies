import { useState, useEffect, memo } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-500 dark:text-blue-400 font-semibold"
      : "text-black dark:text-white hover:text-blue-500";

  // قراءة الوضع من localStorage مرة واحدة عند بداية التشغيل
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("Mode") === "true";
  });

  // تحديث الـ DOM و localStorage عند تغير الوضع
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("Mode", String(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <nav className="w-full fixed top-0 z-50 bg-white dark:bg-slate-900 shadow-md dark:shadow-slate-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl sm:text-2xl font-bold text-black dark:text-white">
          🎬 Movie App
        </h1>

        <ul className="flex flex-wrap justify-center gap-4 sm:gap-8 text-sm sm:text-base">
          <li>
            <NavLink className={linkStyle} to="/">
              Home
            </NavLink>
          </li>

          <li>
            <NavLink className={linkStyle} to="/movies">
              Movies
            </NavLink>
          </li>

          <li>
            <NavLink className={linkStyle} to="/favorites">
              Favorites
            </NavLink>
          </li>
        </ul>

        <button
          onClick={toggleDarkMode}
          className="bg-blue-500 hover:bg-blue-600 transition px-3 sm:px-4 py-2 rounded-lg text-white"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
}

export default memo(Navbar);