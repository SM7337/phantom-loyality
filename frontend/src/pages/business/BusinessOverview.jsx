import { useOutletContext, useNavigate } from "react-router";
import { ScopeToggle, Top, rs } from "./BusinessPages";

// TODO: replace with totals from your API
const SAMPLE_STATS = {
  sales: 184500,
  purchases: 32,
  issued: 1845,
  redeemed: 600,
  redemptions: 4,
  members: 8,
};
const SAMPLE_WEEK = [
  ["Sat", 18000],
  ["Sun", 26000],
  ["Mon", 14000],
  ["Tue", 22000],
  ["Wed", 31000],
  ["Thu", 27000],
  ["Fri", 46500],
];
const SAMPLE_TOP = [
  ["Nimali Perera", 48200],
  ["Kasun Silva", 41750],
  ["Ayesha Fernando", 36900],
  ["Dinesh Jayasuriya", 29300],
  ["Tharushi Wijesinghe", 24100],
];

function Stat({ label, value, note }) {
  return (
    <div className="cd kp">
      <small>{label}</small>
      <b>{value}</b>
      <small>{note}</small>
    </div>
  );
}

export default function BusinessOverview() {
  const { scope, current, userData } = useOutletContext(); // scopeIds is also available for your future API calls
  const s = SAMPLE_STATS;
  const max = Math.max(1, ...SAMPLE_WEEK.map(([, v]) => v));
  const navigate = useNavigate();

  if (userData.businesses.length === 0) {
    navigate("/dashboard/business/businesses", { replace: true });
  }

  return (
    <>
      <Top
        kicker={
          scope === "all"
            ? "All businesses"
            : (current?.businessName ?? "Business workspace")
        }
        title="Overview"
      >
        <ScopeToggle />
      </Top>
      <div className="g g4">
        <Stat
          label="Total sales"
          value={rs(s.sales)}
          note={`${s.purchases} purchases`}
        />
        <Stat label="Points issued" value={s.issued.toLocaleString("en-US")} />
        <Stat
          label="Points redeemed"
          value={s.redeemed.toLocaleString("en-US")}
          note={`${s.redemptions} redemptions`}
        />
        <Stat label="Members" value={s.members} />
      </div>
      <div className="g g2">
        <div className="cd">
          <h3>Sales · last 7 days</h3>
          <div className="chart">
            {SAMPLE_WEEK.map(([day, v]) => (
              <div
                key={day}
                style={{ height: Math.max((v / max) * 100, 3) + "%" }}
              >
                <em>{Math.round(v / 1000)}k</em>
                <span>{day}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="cd">
          <h3>Top customers</h3>
          {SAMPLE_TOP.map(([name, total], i) => (
            <div className="cu" key={name}>
              <span className="rk">{i + 1}</span>
              <span>{name}</span>
              <b>{rs(total)}</b>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
