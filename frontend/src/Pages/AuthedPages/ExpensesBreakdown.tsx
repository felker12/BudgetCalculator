import { useEffect, useState } from "react";
import { type ChartData } from "../../Components/Charts/ChartData";
import PieChart from "../../Components/Charts/PieChart";
import BarChart from "../../Components/Charts/BarChart";

const getUserExpensesByCategory = async () => {
  const token = localStorage.getItem("token");

  const response = await fetch("/api/get-user-expenses-by-category", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
};

const ExpensesBreakdown = () => {
  const id = localStorage.getItem("id");
  const [expenseData, setExpenseData] = useState<ChartData[]>([]);

  const loadEpenseData = async () => {
    try {
      setExpenseData(await getUserExpensesByCategory());
    } catch {}
  };

  useEffect(() => {
    if (id === null) return;

    void loadEpenseData();
  }, [id]);

  return (
    <div
      className="border-2 border-gray-900 w-8xl max-w-3/4
      mx-auto mt-28 p-4 rounded-2xl
      shadow-gray-950 shadow-lg
      bg-slate-700/80 min-h-96 h-[70dvh]
      flex gap-4"
    >
      <PieChart data={expenseData} />
      <BarChart data={expenseData} />
    </div>
  );
};

export default ExpensesBreakdown;
