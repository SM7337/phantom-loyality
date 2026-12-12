import { useOutletContext } from "react-router";
import { ScopeToggle, Top, rs } from "../business/BusinessPages";

// TODO: replace with totals from your API (use scopeIds from the outlet context to pick the businesses)
const SAMPLE_STATS = { purchases: 12, earned: 1845, redeemed: 600, redemptions: 4 };
const SAMPLE_WEEK = [["Sat", 1800], ["Sun", 2600], ["Mon", 1400], ["Tue", 2200], ["Wed", 3100], ["Thu", 2700], ["Fri", 4650]];

function Stat({ label, value, note }) {
  return <div className="cd kp"><small>{label}</small><b>{value}</b><small>{note}</small></div>;
}

export default function UserOverview() {
  const { memberships, current, scope } = useOutletContext();
  const shown = scope === "all" ? memberships : current ? [current] : [];

  // points and spending come from the memberships; the rest is sample data
  const points = shown.reduce((sum, b) => sum + b.points, 0);
  const spent = shown.reduce((sum, b) => sum + b.spent, 0);
  const s = SAMPLE_STATS;
  const max = Math.max(1, ...SAMPLE_WEEK.map(([, v]) => v));
  const used = s.earned ? (s.redeemed / s.earned) * 100 : 0;

  return (
    <>
      <Top kicker={scope === "all" ? "All businesses" : current?.businessName ?? "Loyalty member"} title="Overview"><ScopeToggle /></Top>
      <div className="g g4">
        <Stat label="Points balance" value={points.toLocaleString("en-US")} note={`${shown.length} ${shown.length === 1 ? "business" : "businesses"}`} />
        <Stat label="Total spent" value={rs(spent)} note={`${s.purchases} purchases`} />
        <Stat label="Points earned" value={s.earned.toLocaleString("en-US")} />
        <Stat label="Points redeemed" value={s.redeemed.toLocaleString("en-US")} note={`${s.redemptions} redemptions`} />
      </div>
      <div className="g g2">
        <div className="cd">
          <h3>Spending · last 7 days</h3>
          <div className="chart">
            {SAMPLE_WEEK.map(([day, v]) => (
              <div key={day} style={{ height: Math.max((v / max) * 100, 3) + "%" }}><em>{(v / 1000).toFixed(1)}k</em><span>{day}</span></div>
            ))}
          </div>
        </div>
        <div className="cd">
          <h3>Spending by business</h3>
          {!shown.length && <p className="mut">No businesses yet.</p>}
          {[...shown].sort((a, b) => b.spent - a.spent).map((b, i) => (
            <div className="cu" key={b._id}><span className="rk">{i + 1}</span><span>{b.businessName}</span><b>{rs(b.spent)}</b></div>
          ))}
        </div>
      </div>
      <div className="cd">
        <h3>Points earned vs redeemed</h3>
        <div className="hb"><span>Earned</span><div className="bar"><i style={{ width: "100%" }} /></div><b>{s.earned}</b></div>
        <div className="hb"><span>Redeemed</span><div className="bar"><i style={{ width: used + "%" }} /></div><b>{s.redeemed}</b></div>
      </div>
    </>
  );
}
