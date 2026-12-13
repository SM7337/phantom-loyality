import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { rs } from "../BusinessPages";

// data: [{ name: string, spent: number }] (already sorted, top 5)
export default function TopCustomersChart({ data = [] }) {
  return (
    <div className="cd">
      <h3>Top customers</h3>
      <small>Top 5 customers by total spending</small>

      <div style={{ height: 280, width: "100%", marginTop: 16 }}>
        {data.length === 0 ? (
          <p className="mut">No purchases yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
              <CartesianGrid stroke="var(--bd)" horizontal={false} />
              <XAxis type="number" stroke="var(--mut)" axisLine={false} tickLine={false} allowDecimals={false} />
              <YAxis type="category" dataKey="name" width={110} stroke="var(--mut)" axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(value) => rs(value)}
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
              <Bar dataKey="spent" name="Spent" fill="var(--hl)" radius={[0, 6, 6, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
