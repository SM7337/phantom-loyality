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
      <div className="g g2e">
        <TransactionChart />
        <LoyaltyPointsChart />
      </div>
    </>
  );
}
