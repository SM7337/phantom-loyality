import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = {
  Completed: "var(--hl)",
  Pending: "#d9a400",
  Rejected: "var(--bad)",
};

// data: [{ name: "Completed" | "Pending" | "Rejected", value: number }]
export default function RedeemStatusChart({ data = [] }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="cd">
      <h3>Redeem status</h3>
      <small>Completed vs pending vs rejected redeems</small>

      <div style={{ height: 280, width: "100%", marginTop: 16 }}>
        {total === 0 ? (
          <p className="mut">No redeems yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.filter((d) => d.value > 0)}
                dataKey="value"
                nameKey="name"
                innerRadius="55%"
                outerRadius="80%"
                paddingAngle={3}
                stroke="none"
              >
                {data.filter((d) => d.value > 0).map((d) => (
                  <Cell key={d.name} fill={COLORS[d.name]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg2)",
                  border: "1px solid var(--bd)",
                  borderRadius: "12px",
                  color: "var(--fg)",
                }}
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
