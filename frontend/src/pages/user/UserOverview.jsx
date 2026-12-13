import { useOutletContext } from "react-router";
import { ScopeToggle, Top, rs } from "../business/BusinessPages";

const SAMPLE_WEEK = [
  ["Sat", 1800],
  ["Sun", 2600],
  ["Mon", 1400],
  ["Tue", 2200],
  ["Wed", 3100],
  ["Thu", 2700],
  ["Fri", 4650],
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

export default function UserOverview() {
  const { memberships, current, scope, userData } = useOutletContext();

  const shownList = (
    scope === "all" ? memberships : current ? [current] : []
  ).map((membership) => ({
    ...membership,
    purchases: userData.userPurchases.filter(
      (purchase) =>
        purchase.employer?._id?.toString() ===
        membership.business?._id?.toString(),
    ),
  }));

  // Spending of the current list
  const businessPurchases = shownList.flatMap(
    (membership) => membership.purchases,
  );

  const totalMoneySpent = businessPurchases.reduce(
    (sum, b) => sum + (b.amount ?? 0),
    0,
  );

  const points = shownList.reduce((sum, b) => sum + (b.points ?? 0), 0);
  const pointsEarned = shownList.reduce(
    (sum, b) => sum + (b.pointsEarned ?? 0),
    0,
  );
  const pointsRedeemed = shownList.reduce(
    (sum, b) => sum + (b.pointsRedeemed ?? 0),
    0,
  );

  let redeems;
  if (scope === "all") {
    redeems = userData.customerRedeems || [];
  } else {
    redeems = userData.customerRedeems.filter(
      (redeem) =>
        redeem.business.toString() === current.business._id.toString(),
    );
  }

  const max = Math.max(1, ...SAMPLE_WEEK.map(([, v]) => v));

  return (
    <>
      <Top
        kicker={
          scope === "all"
            ? "All businesses"
            : (current?.business.businessName ?? "Loyalty member")
        }
        title="Overview"
      >
        <ScopeToggle />
      </Top>
      <div className="g g4">
        <Stat
          label="Total spent"
          value={rs(totalMoneySpent)}
          note={`${businessPurchases.length} purchases`}
        />
        <Stat
          label="Points balance"
          value={points.toLocaleString("en-US")}
          note={`${shownList.length} ${shownList.length === 1 ? "business" : "businesses"}`}
        />
        <Stat
          label="Points earned"
          value={pointsEarned.toLocaleString("en-US")}
        />
        <Stat
          label="Points redeemed"
          value={pointsRedeemed.toLocaleString("en-US")}
          note={`${redeems.length} redemptions`}
        />
      </div>
      <div className="g g2">
        <div className="cd">
          <h3>Spending · last 7 days</h3>
          <div className="chart">
            {SAMPLE_WEEK.map(([day, v]) => (
              <div
                key={day}
                style={{ height: Math.max((v / max) * 100, 3) + "%" }}
              >
                <em>{(v / 1000).toFixed(1)}k</em>
                <span>{day}</span>
              </div>
            ))}
          </div>
        </div>
        {scope === "all" && (
          <div className="cd">
            <h3>Spending by business</h3>
            {!shownList.length && <p className="mut">No businesses yet.</p>}
            {[...shownList]
              .sort((a, b) => b.spent - a.spent)
              .map((b, i) => (
                <div className="cu" key={b._id}>
                  <span className="rk">{i + 1}</span>
                  <span>{b.businessName}</span>
                  <b>
                    {rs(
                      b.purchases.reduce((sum, p) => sum + (p.amount ?? 0), 0),
                    )}
                  </b>
                </div>
              ))}
          </div>
        )}
      </div>
    </>
  );
}
