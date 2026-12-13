import { Badge } from "../../business/BusinessPages";

// rewards: [{ id, name, cost, balance, businessName? }] (already sorted, closest first)
export default function RewardProgress({ rewards = [], showBusiness = false }) {
  return (
    <div className="cd">
      <h3>Progress to rewards</h3>
      <small>How close you are to each reward</small>

      <div style={{ marginTop: 16 }}>
        {rewards.length === 0 && <p className="mut">No rewards available yet.</p>}
        {rewards.map((r) => {
          const pct = r.cost > 0 ? Math.min(100, (r.balance / r.cost) * 100) : 0;
          const ready = r.balance >= r.cost;
          return (
            <div key={r.id} style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span>
                  <b>{r.name}</b>
                  {showBusiness && r.businessName && <small style={{ display: "block" }}>{r.businessName}</small>}
                </span>
                {ready ? <Badge>Ready to claim</Badge> : <small>{r.balance.toLocaleString("en-US")} / {r.cost.toLocaleString("en-US")} points</small>}
              </div>
              <div className="bar"><i style={{ width: pct + "%" }} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
