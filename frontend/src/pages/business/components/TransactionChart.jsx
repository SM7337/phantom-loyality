import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { rs } from "../BusinessPages";

// weekData: last 7 days, monthData: last 30 days. Both: [{ day: "Dec 11", transactions: number }]
export default function TransactionChart({ weekData = [], monthData = [] }) {
  const [range, setRange] = useState("week");
  const data = range === "week" ? weekData : monthData;

  return (
    <div className="cd">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h3>Transaction activity</h3>
          <small>
            Sales per day, {range === "week" ? "last 7 days" : "last 30 days"}
          </small>
        </div>
        <div className="seg" role="group" aria-label="Range">
          <button
            type="button"
            className={range === "week" ? "on" : ""}
            aria-pressed={range === "week"}
            onClick={() => setRange("week")}
          >
            7 days
          </button>
          <button
            type="button"
            className={range === "month" ? "on" : ""}
            aria-pressed={range === "month"}
            onClick={() => setRange("month")}
          >
            30 days
          </button>
        </div>
      </div>

      <div style={{ height: 280, width: "100%", marginTop: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid stroke="var(--bd)" vertical={false} />
            <XAxis
              dataKey="day"
              stroke="var(--mut)"
              axisLine={false}
              tickLine={false}
              minTickGap={16}
            />
            <YAxis
              stroke="var(--mut)"
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              formatter={(value) => rs(value)}
              contentStyle={{
                backgroundColor: "var(--bg2)",
                border: "1px solid var(--bd)",
                borderRadius: "12px",
                color: "var(--fg)",
              }}
              cursor={{ fill: "var(--cd)" }}
              itemStyle={{ textTransform: "capitalize", color: "var(--fg)" }}
              labelStyle={{ textTransform: "capitalize", color: "var(--fg)" }}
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
