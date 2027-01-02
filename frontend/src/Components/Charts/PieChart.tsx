import { PieChart as Chart, Pie, Tooltip, Legend } from "recharts";
import { type ChartProps, CHART_COLORS as COLORS } from "./ChartData";

const RADIAN = Math.PI / 180;

const renderInnerPercent = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-(midAngle ?? 0) * RADIAN);
  const y = cy + radius * Math.sin(-(midAngle ?? 0) * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={12}
      fontWeight={600}
    >
      {`${((percent ?? 0) * 100).toFixed(0)}%`}
    </text>
  );
};

const PieChart = ({ data }: ChartProps) => {
  const chartData = data.map((item, index) => ({
    ...item,
    fill: COLORS[index % COLORS.length],
  }));

  return (
    <Chart width={320} height={320}>
      <Pie
        data={chartData}
        dataKey="value"
        nameKey="name"
        outerRadius={110}
        labelLine={false}
        label={renderInnerPercent}
      />
      <Tooltip />
      <Legend
        position="bottom"
        iconType="circle"
        wrapperStyle={{ paddingTop: "12px" }}
      />
    </Chart>
  );
};

export default PieChart;
