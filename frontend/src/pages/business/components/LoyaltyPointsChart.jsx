import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { week: "Week 1", issued: 4200, redeemed: 1200 },
  { week: "Week 2", issued: 5100, redeemed: 1800 },
  { week: "Week 3", issued: 4800, redeemed: 2100 },
  { week: "Week 4", issued: 6200, redeemed: 2500 },
];

export default function LoyaltyPointsChart() {
  return (
    <div className="surface-card w-full p-6">
      <div className="mb-6">
        <h2 className="text-on-surface text-lg font-semibold">
          Loyalty Points Overview
        </h2>
        <p className="text-secondary/60 text-sm">
          Points earned vs redeemed over the last 30 days
        </p>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              stroke="var(--md-outline-variant)"
              vertical={false}
            />

            <XAxis
              dataKey="week"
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
              cursor={{ stroke: "var(--md-outline)" }}
              itemStyle={{
                textTransform: "capitalize",
                color: "var(--md-primary)",
              }}
              labelStyle={{
                color: "var(--md-on-surface)",
              }}
            />

            <Legend
              formatter={(value) =>
                value.charAt(0).toUpperCase() + value.slice(1)
              }
            />

            <Line
              type="monotone"
              dataKey="issued"
              name="Points Issued"
              stroke="var(--md-primary)"
              strokeWidth={3}
              dot={{ r: 4, fill: "var(--md-primary)" }}
              activeDot={{ r: 7 }}
            />

            <Line
              type="monotone"
              dataKey="redeemed"
              name="Points Redeemed"
              stroke="var(--md-tertiary)"
              strokeWidth={3}
              dot={{ r: 4, fill: "var(--md-tertiary)" }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
