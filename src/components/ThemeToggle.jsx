import { useApp } from "../context/AppContext";

const ThemeToggle = () => {
  const { darkMode, setDarkMode } = useApp();

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className={`px-3 py-1.5 rounded-lg text-sm border transition-all duration-200
        ${
          darkMode
            ? "bg-[#111113] border-[#2a2a2a] text-white hover:border-gray-500"
            : "bg-white border-gray-300 text-black hover:border-gray-400"
        }`}
    >
      {darkMode ? "🔆" : "🌙"}
    </button>
  );
};

export default ThemeToggle;
