import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

// data: [{ name: string, redeems: number }] (already sorted, top 5)
export default function TopRewardsChart({ data = [] }) {
  return (
    <div className="cd">
      <h3>Top rewards</h3>
      <small>Most redeemed rewards</small>

      <div style={{ height: 280, width: "100%", marginTop: 16 }}>
        {data.length === 0 ? (
          <p className="mut">No completed redeems yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
              <CartesianGrid stroke="var(--bd)" horizontal={false} />
              <XAxis type="number" stroke="var(--mut)" axisLine={false} tickLine={false} allowDecimals={false} />
              <YAxis type="category" dataKey="name" width={110} stroke="var(--mut)" axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg2)",
                  border: "1px solid var(--bd)",
                  borderRadius: "12px",
                  color: "var(--fg)",
                }}
                cursor={{ fill: "var(--cd)" }}
                itemStyle={{ color: "var(--fg)" }}
                labelStyle={{ color: "var(--fg)" }}
              />
              <Bar dataKey="redeems" name="Redeems" fill="var(--hl)" radius={[0, 6, 6, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
