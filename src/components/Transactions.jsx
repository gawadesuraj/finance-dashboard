import { useState } from "react";
import { useApp } from "../context/AppContext";

const Transactions = () => {
  const { transactions, role, darkMode, setTransactions } = useApp();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredData = transactions.filter((t) => {
    const matchesSearch = t.category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter = filter === "all" ? true : t.type === filter;

    return matchesSearch && matchesFilter;
  });

  // ➕ Add transaction (simple + clean)
  const handleAdd = () => {
    const category = prompt("Enter category:");
    const amount = Number(prompt("Enter amount:"));
    const type = prompt("income or expense:");

    if (!category || !amount || !type) return;

    const newTransaction = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      category,
      amount,
      type,
    };

    setTransactions((prev) => [...prev, newTransaction]);
  };

  return (
    <div
      className={`rounded-2xl p-5 space-y-4 border transition-all duration-300
        ${
          darkMode
            ? "bg-[#111113]/80 border-[#2a2a2a]"
            : "bg-white border-gray-200"
        }`}
    >
      {/* Top Controls */}
      <div className="flex flex-col md:flex-row md:justify-between gap-3">
        <input
          type="text"
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`rounded-lg px-3 py-2 text-sm w-full md:w-1/3 border
            ${
              darkMode
                ? "bg-[#0B0B0F] border-[#2a2a2a] text-white"
                : "bg-gray-50 border-gray-300 text-black"
            }`}
        />

        <div className="flex gap-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className={`rounded-lg px-3 py-2 text-sm border
              ${
                darkMode
                  ? "bg-[#0B0B0F] border-[#2a2a2a] text-white"
                  : "bg-gray-50 border-gray-300 text-black"
              }`}
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Admin Only Button */}
          {role === "admin" && (
            <button
              onClick={handleAdd}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition
                ${
                  darkMode
                    ? "bg-white text-black hover:opacity-90"
                    : "bg-black text-white hover:opacity-90"
                }`}
            >
              + Add
            </button>
          )}
        </div>
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredData.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">
            <p>No transactions found</p>
            <p className="text-xs mt-1">
              Try changing filters or add a new transaction
            </p>
          </div>
        ) : (
          filteredData.map((t) => (
            <div
              key={t.id}
              className={`flex justify-between items-center rounded-xl p-4 border transition-all duration-200 hover:scale-[1.01]
                ${
                  darkMode
                    ? "bg-[#0B0B0F] border-[#2a2a2a] hover:border-gray-500"
                    : "bg-gray-50 border-gray-200 hover:border-gray-400"
                }`}
            >
              <div>
                <p className="font-medium">{t.category}</p>
                <p
                  className={`text-xs ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {t.date}
                </p>
              </div>

              <div className="text-right">
                <p
                  className={`font-semibold ${
                    t.type === "income" ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}₹{t.amount}
                </p>
                <p
                  className={`text-xs capitalize ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {t.type}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Transactions;
