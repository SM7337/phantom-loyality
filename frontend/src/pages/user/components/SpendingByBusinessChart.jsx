import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { rs } from "../../business/BusinessPages";

const COLORS = ["var(--hl)", "#d9a400", "#4ecdc4", "#ff6b6b", "#a78bfa", "#8fa593"];

// data: [{ name: string, value: number }]  (value = money spent)
export default function SpendingByBusinessChart({ data = [] }) {
  const shown = data.filter((d) => d.value > 0);

  return (
    <div className="cd">
      <h3>Spending by business</h3>
      <small>Where your money went</small>

      <div style={{ height: 280, width: "100%", marginTop: 16 }}>
        {shown.length === 0 ? (
          <p className="mut">No purchases yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={shown} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="80%" paddingAngle={3} stroke="none">
                {shown.map((d, i) => <Cell key={d.name} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip
                formatter={(value) => rs(value)}
                contentStyle={{ backgroundColor: "var(--bg2)", border: "1px solid var(--bd)", borderRadius: "12px", color: "var(--fg)" }}
                itemStyle={{ color: "var(--fg)" }}
                labelStyle={{ color: "var(--fg)" }}
              />
              <Legend formatter={(value) => <span style={{ color: "var(--fg)" }}>{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
