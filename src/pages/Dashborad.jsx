import SummaryCards from "../components/SummaryCards";
import RoleSwitcher from "../components/RoleSwitcher";
import Transactions from "../components/Transactions";
import BalanceChart from "../components/BalanceChart";
import ExpenseChart from "../components/ExpenseChart";
import Insights from "../components/Insights";
import ThemeToggle from "../components/ThemeToggle";

const Dashboard = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Top Bar */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          Finance Dashboard
        </h1>

        <div className="flex gap-3">
          <ThemeToggle />
          <RoleSwitcher />
        </div>
      </div>

      {/* Summary */}
      <SummaryCards />

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <BalanceChart />
        <ExpenseChart />
      </div>

      {/* Insights */}
      <Insights />

      {/* Transactions */}
      <Transactions />
    </div>
  );
};

export default Dashboard;
