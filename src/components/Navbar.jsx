import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("darkMode") === "true";
    setDark(saved);
    document.documentElement.classList.toggle("dark", saved);
  }, []);

  function toggleDark() {
    const newVal = !dark;
    setDark(newVal);
    localStorage.setItem("darkMode", newVal);
    document.documentElement.classList.toggle("dark", newVal);
  }

  return (
    <div className="bg-white dark:bg-gray-900 shadow px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white">
        Brand Mention Tracker
      </h1>

      <button
        onClick={toggleDark}
        className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
      >
        {dark ? <FaSun size={18} /> : <FaMoon size={18} />}
      </button>
    </div>
  );
}
