import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const EARNED = "var(--hl)";
const REDEEMED = "#d9a400";

// data: [{ day: "Dec 11", earned: number, redeemed: number }]
export default function PointsEarnedRedeemedChart({ data = [] }) {
  return (
    <div className="cd">
      <h3>Points earned vs redeemed</h3>
      <small>Over the last 30 days</small>

      <div style={{ height: 280, width: "100%", marginTop: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="var(--bd)" vertical={false} />
            <XAxis dataKey="day" stroke="var(--mut)" axisLine={false} tickLine={false} minTickGap={24} />
            <YAxis stroke="var(--mut)" axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip
              contentStyle={{ backgroundColor: "var(--bg2)", border: "1px solid var(--bd)", borderRadius: "12px", color: "var(--fg)" }}
              cursor={{ stroke: "var(--bd)" }}
              itemStyle={{ color: "var(--fg)" }}
              labelStyle={{ color: "var(--fg)" }}
            />
            <Legend formatter={(value) => <span style={{ color: "var(--fg)" }}>{value}</span>} />
            <Line type="monotone" dataKey="earned" name="Points Earned" stroke={EARNED} strokeWidth={3} dot={false} activeDot={{ r: 7 }} />
            <Line type="monotone" dataKey="redeemed" name="Points Redeemed" stroke={REDEEMED} strokeWidth={3} dot={false} activeDot={{ r: 7 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
