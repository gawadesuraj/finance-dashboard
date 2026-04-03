import { createContext, useContext, useState, useEffect } from "react";
import { transactions as initialData } from "../data/mockData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(initialData);
  const [role, setRole] = useState("viewer");
  const [darkMode, setDarkMode] = useState(true);

  // 🌙 Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setDarkMode(savedTheme === "dark");
    }
  }, []);

  // 🌙 Apply theme to body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }

    // 💾 Save theme
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // 💾 Save transactions (optional but TOP 5%)
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // 💾 Load transactions (optional)
  useEffect(() => {
    const savedData = localStorage.getItem("transactions");
    if (savedData) {
      setTransactions(JSON.parse(savedData));
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        transactions,
        setTransactions,
        role,
        setRole,
        darkMode,
        setDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
