import { useApp } from "../context/AppContext";

const Insights = () => {
  const { transactions, darkMode } = useApp();

  // Build expense map
  const expenseMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount;
    }
  });

  const categories = Object.keys(expenseMap);

  const highestCategory =
    categories.length > 0
      ? categories.reduce((a, b) => (expenseMap[a] > expenseMap[b] ? a : b))
      : null;

  const totalExpense = categories.length
    ? Object.values(expenseMap).reduce((sum, val) => sum + val, 0)
    : 0;

  return (
    <div
      className={`rounded-2xl p-5 space-y-4 border transition-all duration-300
        ${
          darkMode
            ? "bg-[#111113]/80 border-[#2a2a2a]"
            : "bg-white border-gray-200"
        }`}
    >
      {/* top gradient line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gray-400/30 to-transparent mb-3" />

      <h2 className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
        Insights
      </h2>

      {categories.length === 0 ? (
        <div className="text-sm text-gray-400 text-center py-6">
          No insights available yet
        </div>
      ) : (
        <div className="space-y-2 text-sm">
          <p>
            Highest spending category:{" "}
            <span className="font-medium">{highestCategory}</span>
          </p>

          <p>
            Total expenses:{" "}
            <span className="font-medium text-red-500">
              ₹ {totalExpense.toLocaleString()}
            </span>
          </p>

          <p className={`${darkMode ? "text-gray-400" : "text-gray-500"}`}>
            You are spending the most on{" "}
            <span className="font-medium text-yellow-500">
              {highestCategory}
            </span>
            . Consider optimizing this category.
          </p>
        </div>
      )}
    </div>
  );
};

export default Insights;
