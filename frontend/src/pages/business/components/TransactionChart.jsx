import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", transactions: 32 },
  { day: "Tue", transactions: 45 },
  { day: "Wed", transactions: 38 },
  { day: "Thu", transactions: 58 },
  { day: "Fri", transactions: 72 },
  { day: "Sat", transactions: 95 },
  { day: "Sun", transactions: 66 },
];

export default function TransactionChart() {
  return (
    <div className="surface-card w-full p-6">
      <div className="mb-6">
        <h2 className="text-on-surface text-lg font-semibold">
          Transaction Activity
        </h2>
        <p className="text-secondary/60 text-sm">
          Transactions over the last 7 days
        </p>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid
              stroke="var(--md-outline-variant)"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              stroke="var(--md-secondary)"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              stroke="var(--md-secondary)"
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "var(--md-surface-container-high)",
                border: "1px solid var(--md-outline-variant)",
                borderRadius: "8px",
                color: "var(--md-on-surface)",
              }}
              cursor={{ fill: "var(--md-hover)" }}
              itemStyle={{
                textTransform: "capitalize",
                color: "var(--md-primary)",
              }}
              labelStyle={{
                textTransform: "capitalize",
                color: "var(--md-on-surface)",
              }}
            />

            <Bar
              dataKey="transactions"
              fill="var(--md-primary)"
              radius={[6, 6, 0, 0]}
              barSize={96}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
