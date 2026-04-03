import { useApp } from "../context/AppContext";

const SummaryCards = () => {
  const { transactions, darkMode } = useApp();

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  const cards = [
    { title: "Balance", value: balance },
    { title: "Income", value: income },
    { title: "Expenses", value: expenses },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`rounded-2xl p-5 border transition-all duration-300 hover:scale-[1.02]
            ${
              darkMode
                ? "bg-[#111113]/80 border-[#2a2a2a] hover:border-gray-500"
                : "bg-white border-gray-200 hover:border-gray-400"
            }`}
        >
          {/* subtle top gradient line */}
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gray-400/30 to-transparent mb-3" />

          <p
            className={`text-sm ${
              darkMode ? "text-gray-400" : "text-gray-500"
            }`}
          >
            {card.title}
          </p>

          <h2 className="text-2xl font-semibold mt-2">
            ₹ {card.value.toLocaleString()}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
