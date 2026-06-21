import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts";

function Chart({ transactions }) {

  const data = transactions.map((t) => ({
    name: t.date
      ? new Date(t.date).toLocaleDateString()
      : "",
    value: t.amount
  }));

  return (
    <div className="chart-box">

      <div className="chart-header">
        <h2>📈 Transaction Trends</h2>
        <span>Track your income & expenses over time</span>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data}>

          <defs>
            <linearGradient
              id="colorValue"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#4CAF50"
                stopOpacity={0.4}
              />
              <stop
                offset="95%"
                stopColor="#4CAF50"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            opacity={0.2}
          />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="value"
            stroke="#4CAF50"
            fillOpacity={1}
            fill="url(#colorValue)"
          />

          <Line
            type="monotone"
            dataKey="value"
            stroke="#4CAF50"
            strokeWidth={4}
            dot={{ r: 6 }}
          />

        </AreaChart>
      </ResponsiveContainer>

    </div>
  );
}

export default Chart;