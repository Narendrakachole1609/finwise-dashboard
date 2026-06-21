import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function PieChartBox({ transactions }) {

  const income = transactions
    .filter(t => t.type === "Income")
    .reduce((a,b) => a + b.amount,0);

  const expense = transactions
    .filter(t => t.type === "Expense")
    .reduce((a,b) => a + b.amount,0);

  const data = [
    { name: "Income", value: income },
    { name: "Expense", value: expense }
  ];

  const COLORS = [
    "#22c55e",
    "#ef4444"
  ];

  return (
    <div className="pie-box">

      <h3>Financial Breakdown</h3>

      <ResponsiveContainer width="100%" height={320}>
        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            outerRadius={110}
            label
          >

            {data.map((entry,index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}

          </Pie>

          <Tooltip />
          <Legend />

        </PieChart>
      </ResponsiveContainer>

    </div>
  );
}

export default PieChartBox;