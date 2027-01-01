import { PieChart as Chart, Pie, Tooltip, Legend } from "recharts";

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

const COLORS = [
  "#5c8ee6",
  "#39b894",
  "#af80d5",
  "#e87785",
  "#D62728",
  "#0072B2",
  "#e5a84b",
  "#7F7F7F",
  "#2CA02C",
  "#8C564B",
];

export type PieChartData = {
  name: string;
  value: number;
};

export type PieChartProps = {
  data: PieChartData[];
};

const PieChart = ({ data }: PieChartProps) => {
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
        verticalAlign="bottom"
        iconType="circle"
        wrapperStyle={{ paddingTop: "12px" }}
      />
    </Chart>
  );
};

export default PieChart;
