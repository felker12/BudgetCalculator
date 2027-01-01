import { PieChart, Pie, Tooltip } from "recharts";

const data = [
  { name: "Housing", value: 1200, fill: "#0088FE" },
  { name: "Food", value: 500, fill: "#00C49F" },
  { name: "Transport", value: 300, fill: "#FFBB28" },
];

const ExpensesBreakdown = () => {
  return (
    <div
      className="border-2 border-gray-900 w-8xl max-w-3/4
      mx-auto mt-28 p-4 rounded-2xl
      shadow-gray-950 shadow-lg
      bg-slate-700/80 min-h-96 h-[70dvh]"
    >
      <PieChart width={320} height={320}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          outerRadius={110}
          label
        />
        <Tooltip />
      </PieChart>
    </div>
  );
};

export default ExpensesBreakdown;
