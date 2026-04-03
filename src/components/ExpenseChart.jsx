import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../context/AppContext";

const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#eab308"];

const ExpenseChart = () => {
  const { transactions, darkMode } = useApp();

  const expenseData = transactions
    .filter((t) => t.type === "expense")
    .reduce((result, t) => {
      const existing = result.find((item) => item.name === t.category);

      if (existing) {
        existing.value += t.amount;
      } else {
        result.push({ name: t.category, value: t.amount });
      }

      return result;
    }, []);

  return (
    <div
      className={`rounded-2xl p-5 border transition-all duration-300
        ${
          darkMode
            ? "bg-[#111113]/80 border-[#2a2a2a]"
            : "bg-white border-gray-200"
        }`}
    >
      {/* top gradient line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gray-400/30 to-transparent mb-3" />

      <h2
        className={`text-sm mb-4 ${
          darkMode ? "text-gray-400" : "text-gray-500"
        }`}
      >
        Spending Breakdown
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={expenseData}
            dataKey="value"
            outerRadius={85}
            innerRadius={40} // makes it donut style (premium)
            paddingAngle={3}
          >
            {expenseData.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: darkMode ? "#111113" : "#ffffff",
              border: "1px solid #2a2a2a",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            labelStyle={{
              color: darkMode ? "#E5E7EB" : "#111827",
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpenseChart;
