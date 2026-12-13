import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

// data: [{ day: "Dec 11", balance: number }]
export default function PointsBalanceChart({ data = [] }) {
  return (
    <div className="cd">
      <h3>Points balance</h3>
      <small>Your balance over the last 30 days</small>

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
            <Line type="monotone" dataKey="balance" name="Balance" stroke="var(--hl)" strokeWidth={3} dot={false} activeDot={{ r: 7 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
