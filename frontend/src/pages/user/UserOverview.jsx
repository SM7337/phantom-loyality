import { useOutletContext } from "react-router";
import { ScopeToggle, Top, rs } from "../business/BusinessPages";
import SpendingTrendChart from "./components/SpendingTrendChart";
import RewardProgress from "./components/RewardProgress";
import PointsBalanceChart from "./components/PointsBalanceChart";
import PointsEarnedRedeemedChart from "./components/PointsEarnedRedeemedChart";
import SpendingByBusinessChart from "./components/SpendingByBusinessChart";
import PointsByBusinessChart from "./components/PointsByBusinessChart";

// ---- helpers ----
const dayKey = (date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

// The last n days, oldest first
function lastDays(n) {
  const days = [];
  for (let i = n - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push({
      key: dayKey(date),
      day: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    });
  }
  return days;
}

function getSpendingHistory(purchases, n) {
  const days = lastDays(n).map((d) => ({ ...d, spent: 0 }));
  const map = new Map(days.map((d) => [d.key, d]));
  purchases.forEach((p) => {
    const day = map.get(dayKey(new Date(p.createdAt)));
    if (day) day.spent += p.amount || 0;
  });
  return days.map(({ day, spent }) => ({ day, spent }));
}

// Points earned (purchases) and redeemed (completed + pending redeems, since points are
// taken off at claim time) per day. Keeps `key`.
function getPointsFlow(purchases, redeems, n) {
  const days = lastDays(n).map((d) => ({ ...d, earned: 0, redeemed: 0 }));
  const map = new Map(days.map((d) => [d.key, d]));
  purchases.forEach((p) => {
    const day = map.get(dayKey(new Date(p.createdAt)));
    if (day) day.earned += p.pointsGiven || 0;
  });
  redeems.forEach((r) => {
    if (r.status !== "completed" && r.status !== "pending") return;
    const day = map.get(dayKey(new Date(r.createdAt)));
    if (day) day.redeemed += r.rewardPrice || 0;
  });
  return days;
}

// Walk backwards from today's real balance to rebuild the running balance
function getBalanceHistory(flow, balanceNow) {
  let balance = balanceNow;
  const out = [];
  for (let i = flow.length - 1; i >= 0; i--) {
    out.push({ day: flow[i].day, balance });
    balance = balance - flow[i].earned + flow[i].redeemed;
  }
  return out.reverse();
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

export default function UserOverview() {
  const { memberships, current, scope, userData } = useOutletContext();

  const shownList = (
    scope === "all" ? memberships : current ? [current] : []
  ).map((membership) => ({
    ...membership,
    purchases: (userData.userPurchases || []).filter(
      (purchase) =>
        purchase.employer?._id?.toString() ===
        membership.business?._id?.toString(),
    ),
  }));

  // Everything below only looks at the businesses in the current scope
  const shownIds = shownList.map((m) => String(m.business?._id));
  const inShown = (value) => shownIds.includes(String(value?._id ?? value));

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

  const redeems = (userData.customerRedeems || []).filter((r) =>
    inShown(r.business),
  );

  // ---- chart data ----
  const weekData = getSpendingHistory(businessPurchases, 7);
  const monthData = getSpendingHistory(businessPurchases, 30);

  const flow = getPointsFlow(businessPurchases, redeems, 30);
  const flowData = flow.map(({ day, earned, redeemed }) => ({
    day,
    earned,
    redeemed,
  }));
  const balanceData = getBalanceHistory(flow, points);

  // rewards of the businesses this user is a member of: [{ _id, business, name, price }]
  const balances = new Map(
    shownList.map((m) => [String(m.business?._id), m.points ?? 0]),
  );
  const businessNames = new Map(
    shownList.map((m) => [String(m.business?._id), m.business?.businessName]),
  );
  const rewardProgress = (userData.membershipRewards || [])
    .filter((r) => inShown(r.business))
    .map((r) => {
      const businessId = String(r.business?._id ?? r.business);
      return {
        id: r._id ?? `${businessId}-${r.name}`,
        name: r.name,
        cost: r.price ?? 0,
        balance: balances.get(businessId) ?? 0,
        businessName: businessNames.get(businessId),
      };
    })
    .sort((a, b) => {
      const aReady = a.balance >= a.cost;
      const bReady = b.balance >= b.cost;
      if (aReady !== bReady) return aReady ? 1 : -1; // unaffordable first
      return a.cost - a.balance - (b.cost - b.balance); // then fewest points missing
    })
    .slice(0, 5);

  // all-businesses charts
  const spendingByBusiness = shownList.map((m) => ({
    name: m.business?.businessName ?? "Unknown",
    value: m.purchases.reduce((sum, p) => sum + (p.amount ?? 0), 0),
  }));
  const pointsByBusiness = shownList.map((m) => ({
    name: m.business?.businessName ?? "Unknown",
    points: m.points ?? 0,
  }));

  return (
    <>
      <Top
        kicker={
          scope === "all"
            ? "All businesses"
            : (current?.business?.businessName ?? "Loyalty member")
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

      <div className="g g2e">
        <SpendingTrendChart weekData={weekData} monthData={monthData} />
        <RewardProgress
          rewards={rewardProgress}
          showBusiness={scope === "all"}
        />
      </div>

      <div className="g g2e">
        <PointsBalanceChart data={balanceData} />
        <PointsEarnedRedeemedChart data={flowData} />
      </div>

      {/* only useful when comparing several businesses */}
      {scope === "all" && (
        <div className="g g2e">
          <SpendingByBusinessChart data={spendingByBusiness} />
          <PointsByBusinessChart data={pointsByBusiness} />
        </div>
      )}
    </>
  );
}
