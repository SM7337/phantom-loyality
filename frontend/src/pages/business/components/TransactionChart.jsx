import { useOutletContext } from "react-router";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function TransactionChart({ data }) {
  return (
    <div className="cd">
      <h3>Transaction activity</h3>
      <small>Transactions over the last 7 days</small>

      <div style={{ height: 280, width: "100%", marginTop: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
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
              cursor={{ fill: "var(--cd)" }}
              itemStyle={{
                textTransform: "capitalize",
                color: "var(--fg)",
              }}
              labelStyle={{
                textTransform: "capitalize",
                color: "var(--fg)",
              }}
            />

            <Bar
              dataKey="transactions"
              fill="var(--hl)"
              radius={[6, 6, 0, 0]}
              maxBarSize={56}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
