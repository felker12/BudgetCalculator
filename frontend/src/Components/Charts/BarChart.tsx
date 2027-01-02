import {
  BarChart as Chart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import { type ChartProps, CHART_COLORS as COLORS } from "./ChartData";

const BarChart = ({ data }: ChartProps) => {
  return (
    <Chart
      style={{
        width: "100%",
        maxWidth: "700px",
        maxHeight: "400px",
        aspectRatio: 1.618,
      }}
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid />
      <XAxis dataKey="name" tick={{ fill: "#ffffff", fontSize: 12 }} />
      <YAxis width="auto" tick={{ fill: "#ffffff", fontSize: 12 }} />
      <Tooltip />
      <Legend />
      <Bar
        dataKey="value"
        name="Expenses"
        fill={COLORS[0]}
        radius={[10, 10, 0, 0]}
      />
    </Chart>
  );
};

export default BarChart;
