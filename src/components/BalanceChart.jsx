import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useApp } from "../context/AppContext";

const BalanceChart = () => {
  const { transactions, darkMode } = useApp();

  let runningBalance = 0;

  const data = transactions.map((t) => {
    runningBalance += t.type === "income" ? t.amount : -t.amount;

    return {
      date: t.date,
      balance: runningBalance,
    };
  });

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
        Balance Trend
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis
            dataKey="date"
            stroke={darkMode ? "#9CA3AF" : "#6B7280"}
            tick={{ fontSize: 12 }}
          />

          <YAxis
            stroke={darkMode ? "#9CA3AF" : "#6B7280"}
            tick={{ fontSize: 12 }}
          />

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

          <Line
            type="monotone"
            dataKey="balance"
            stroke="#4ADE80"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BalanceChart;
