import { useOutletContext, useNavigate } from "react-router";
import { ScopeToggle, Top, rs } from "./BusinessPages";
import TransactionChart from "./components/TransactionChart";
import LoyaltyPointsChart from "./components/LoyaltyPointsChart";

// TODO: replace with totals from your API
const SAMPLE_STATS = {
  sales: 184500,
  purchases: 32,
  issued: 1845,
  redeemed: 600,
  redemptions: 4,
  members: 8,
};

function getDailyPurchaseHistory(purchases, scopeIds) {
  const today = new Date();
  const days = [];

  // Generate the last 7 days
  for (let i = 6; i >= 0; i--) {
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
  const s = SAMPLE_STATS;
  const navigate = useNavigate();

  if (userData.businesses.length === 0) {
    navigate("/dashboard/business/businesses", { replace: true });
  }

  const data = getDailyPurchaseHistory(userData.businessPurchases, scopeIds);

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
      <div className="g g2e">
        <TransactionChart
          data={getDailyPurchaseHistory(userData.businessPurchases, scopeIds)}
        />
        <LoyaltyPointsChart
          data={getDailyPointsHistory(userData.businessPurchases, scopeIds)}
        />
      </div>
    </>
  );
}
