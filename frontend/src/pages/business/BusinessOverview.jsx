import { useOutletContext, useNavigate } from "react-router";
import { ScopeToggle, Top, rs } from "./BusinessPages";
import TransactionChart from "./components/TransactionChart";
import LoyaltyPointsChart from "./components/LoyaltyPointsChart";
import RedeemStatusChart from "./components/RedeemStatusChart";
import TopCustomersChart from "./components/TopCustomersChart";
import TopRewardsChart from "./components/TopRewardsChart";
import RedemptionRate from "./components/RedemptionRate";

function getDailyPurchaseHistory(purchases, scopeIds, n = 7) {
  const today = new Date();
  const days = [];

  // Generate the last n days
  for (let i = n - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const key = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    days.push({
      key,
      day: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      transactions: 0,
    });
  }

  const dailyMap = new Map(days.map((d) => [d.key, d]));

  purchases.forEach((purchase) => {
    // Respect selected business scope
    if (!scopeIds.includes(purchase.employer?._id)) return;

    const date = new Date(purchase.createdAt);

    const key = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    const day = dailyMap.get(key);

    if (!day) return;

    day.transactions += purchase.amount || 0;
  });

  return days.map(({ key, ...day }) => day);
}

function getDailyPointsHistory(purchases, scopeIds) {
  const days = [];

  // Last 30 days
  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const key = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    days.push({
      key,
      day: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      issued: 0,
      redeemed: 0,
    });
  }

  const dailyMap = new Map(days.map((d) => [d.key, d]));

  purchases.forEach((purchase) => {
    if (!scopeIds.includes(purchase.employer?._id)) return;

    const date = new Date(purchase.createdAt);

    const key = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");

    const day = dailyMap.get(key);
    if (!day) return;

    day.issued += purchase.pointsGiven || 0;
  });

  return days.map(({ key, ...day }) => day);
}

// ---- analytics helpers (all respect the selected business scope) ----
const redeemInScope = (r, scopeIds) =>
  scopeIds.includes(String(r.business?._id ?? r.business));

function getRedeemStatusSplit(redeems, scopeIds) {
  const counts = { Completed: 0, Pending: 0, Rejected: 0 };
  redeems.forEach((r) => {
    if (!redeemInScope(r, scopeIds)) return;
    if (r.status === "completed") counts.Completed += 1;
    else if (r.status === "pending") counts.Pending += 1;
    else counts.Rejected += 1; // rejected, cancelled, anything else
  });
  return Object.entries(counts).map(([name, value]) => ({ name, value }));
}

function getTopCustomers(purchases, scopeIds) {
  const totals = new Map();
  purchases.forEach((p) => {
    if (!scopeIds.includes(p.employer?._id)) return;
    const id = p.customer?._id ?? p.customer?.username ?? "unknown";
    const name = p.customer?.name || p.customer?.username || "Unknown";
    const row = totals.get(id) ?? { name, spent: 0 };
    row.spent += p.amount || 0;
    totals.set(id, row);
  });
  return [...totals.values()].sort((a, b) => b.spent - a.spent).slice(0, 5);
}

function getTopRewards(redeems, scopeIds) {
  const counts = new Map();
  redeems.forEach((r) => {
    if (!redeemInScope(r, scopeIds) || r.status !== "completed") return;
    const name = r.rewardName || "Unknown";
    counts.set(name, (counts.get(name) ?? 0) + 1);
  });
  return [...counts.entries()]
    .map(([name, redeems]) => ({ name, redeems }))
    .sort((a, b) => b.redeems - a.redeems)
    .slice(0, 5);
}

function getPointsTotals(purchases, redeems, scopeIds) {
  const issued = purchases
    .filter((p) => scopeIds.includes(p.employer?._id))
    .reduce((sum, p) => sum + (p.pointsGiven || 0), 0);
  const redeemed = redeems
    .filter((r) => redeemInScope(r, scopeIds) && r.status === "completed")
    .reduce((sum, r) => sum + (r.rewardPrice || 0), 0);
  return { issued, redeemed };
}

// Numbers for the four cards, from the real data and respecting the selected scope
function getSummary(purchases, redeems, members, scopeIds) {
  const scopedPurchases = purchases.filter((p) =>
    scopeIds.includes(p.employer?._id),
  );
  const scopedRedeems = redeems.filter((r) => redeemInScope(r, scopeIds));
  const scopedMembers = members.filter((m) =>
    scopeIds.includes(String(m.business?._id ?? m.business)),
  );

  return {
    sales: scopedPurchases.reduce((sum, p) => sum + (p.amount || 0), 0),
    purchases: scopedPurchases.length,
    issued: scopedPurchases.reduce((sum, p) => sum + (p.pointsGiven || 0), 0),
    redeemed: scopedRedeems
      .filter((r) => r.status === "completed")
      .reduce((sum, r) => sum + (r.rewardPrice || 0), 0),
    redemptions: scopedRedeems.filter((r) => r.status === "completed").length,
    pending: scopedRedeems.filter((r) => r.status === "pending").length,
    // the same person can be a member of several of your businesses, count them once
    members: new Set(
      scopedMembers.map((m) => String(m.customer?._id ?? m.customer)),
    ).size,
  };
}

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
  const { scope, current, userData, scopeIds } = useOutletContext(); // scopeIds is also available for your future API calls
  const navigate = useNavigate();

  if (userData.businesses.length === 0) {
    navigate("/dashboard/business/businesses", { replace: true });
  }

  const data = getDailyPurchaseHistory(userData.businessPurchases, scopeIds);

  // Soft lock: advanced analytics are for paid plans (the plan belongs to the account owner)
  const advanced = (userData?.thisUser?.plan ?? "free") !== "free";

  const redeems = userData.businessRedeems || [];
  const totals = getPointsTotals(userData.businessPurchases, redeems, scopeIds);
  const s = getSummary(
    userData.businessPurchases,
    redeems,
    userData.businessMembers || [],
    scopeIds,
  );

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
        <Stat
          label="Points issued"
          value={Math.round(s.issued).toLocaleString("en-US")}
        />
        <Stat
          label="Points redeemed"
          value={Math.round(s.redeemed).toLocaleString("en-US")}
          note={`${s.redemptions} redemptions${s.pending ? ` · ${s.pending} pending` : ""}`}
        />
        <Stat label="Members" value={s.members} />
      </div>
      {advanced ? (
        <>
          <div className="g g2e">
            <TransactionChart
              weekData={getDailyPurchaseHistory(
                userData.businessPurchases,
                scopeIds,
                7,
              )}
              monthData={getDailyPurchaseHistory(
                userData.businessPurchases,
                scopeIds,
                30,
              )}
            />
            <LoyaltyPointsChart
              data={getDailyPointsHistory(userData.businessPurchases, scopeIds)}
            />
          </div>
          <div className="g g2e">
            <TopCustomersChart
              data={getTopCustomers(userData.businessPurchases, scopeIds)}
            />
            <TopRewardsChart data={getTopRewards(redeems, scopeIds)} />
          </div>
          <div className="g g2e">
            <RedeemStatusChart data={getRedeemStatusSplit(redeems, scopeIds)} />
            <RedemptionRate issued={totals.issued} redeemed={totals.redeemed} />
          </div>
        </>
      ) : (
        <>
          {/* Free plan: the basics only */}
          <div className="g g2e">
            <TransactionChart
              weekData={getDailyPurchaseHistory(
                userData.businessPurchases,
                scopeIds,
                7,
              )}
              monthData={getDailyPurchaseHistory(
                userData.businessPurchases,
                scopeIds,
                30,
              )}
            />
            <RedeemStatusChart data={getRedeemStatusSplit(redeems, scopeIds)} />
          </div>
          <div className="cd" style={{ borderColor: "var(--lime)" }}>
            <h3>Unlock advanced analytics</h3>
            <p className="mut" style={{ marginBottom: 14 }}>
              Premium and Enterprise include the loyalty points trend, your top
              customers, your top rewards and your redemption rate.
            </p>
            <button
              type="button"
              className="btn"
              onClick={() => navigate("/dashboard/business/billing")}
            >
              View plans
            </button>
          </div>
        </>
      )}
    </>
  );
}
