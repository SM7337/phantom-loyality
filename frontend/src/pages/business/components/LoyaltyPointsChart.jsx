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

const ISSUED = "var(--hl)";
const REDEEMED = "#d9a400";

export default function LoyaltyPointsChart({ data }) {
  return (
    <div className="cd">
      <h3>Loyalty points overview</h3>
      <small>Points earned vs redeemed over the last 30 days</small>

      <div style={{ height: 280, width: "100%", marginTop: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="var(--bd)" vertical={false} />

            <XAxis
              dataKey="day"
              stroke="var(--mut)"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              stroke="var(--mut)"
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "var(--bg2)",
                border: "1px solid var(--bd)",
                borderRadius: "12px",
                color: "var(--fg)",
              }}
              cursor={{ stroke: "var(--bd)" }}
              itemStyle={{ color: "var(--fg)" }}
              labelStyle={{ color: "var(--fg)" }}
            />

            <Legend
              formatter={(value) => (
                <span style={{ color: "var(--fg)" }}>{value}</span>
              )}
            />

            <Line
              type="monotone"
              dataKey="issued"
              name="Points Issued"
              stroke={ISSUED}
              strokeWidth={3}
              dot={{ r: 4, fill: ISSUED }}
              activeDot={{ r: 7 }}
            />

            <Line
              type="monotone"
              dataKey="redeemed"
              name="Points Redeemed"
              stroke={REDEEMED}
              strokeWidth={3}
              dot={{ r: 4, fill: REDEEMED }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
