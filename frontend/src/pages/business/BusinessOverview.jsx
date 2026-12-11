import { useNavigate } from "react-router";
import {
  ArrowRight,
  Award,
  ArrowUpRight,
  Store,
  TicketCheck,
  Users,
} from "lucide-react";
import TransactionChart from "./components/TransactionChart";
import LoyaltyPointsChart from "./components/LoyaltyPointsChart";

function BusinessOverview() {
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-7xl space-y-10">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="lh-app-kicker">Business workspace</p>
          <h1 className="lh-app-title">
            Over<em>view</em>
          </h1>
          <p className="lh-app-sub">Your loyalty program, at a glance.</p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/business/businesses")}
          className="lh-button lh-button--outline self-start sm:self-auto"
        >
          View businesses <ArrowUpRight size={15} />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total businesses"
          value="0"
          icon={Store}
          note="Registered businesses"
          accent
        />
        <StatCard
          title="Total customers"
          value="0"
          icon={Users}
          note="Across all businesses"
        />
        <StatCard
          title="Loyalty points"
          value="0"
          icon={Award}
          note="Points issued"
        />
        <StatCard
          title="Redeemed points"
          value="0"
          icon={TicketCheck}
          note="Points redeemed for rewards"
          accent
        />
      </div>

      <section className="lh-panel overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-[var(--lh-border)] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="lh-card-title">Activity</h2>
            <p className="mt-2 text-xs text-[var(--lh-muted)]">
              Transactions and points across the businesses you manage.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/business/businesses")}
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition hover:gap-2.5 sm:self-auto"
          >
            Business directory <ArrowRight size={15} />
          </button>
        </div>
        <div className="flex flex-col gap-8 p-6 lg:flex-row lg:items-stretch">
          <div className="min-w-0 w-full flex-1">
            <TransactionChart />
          </div>
          <div className="min-w-0 w-full flex-1">
            <LoyaltyPointsChart />
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, note, accent }) {
  return (
    <div
      className={`lh-panel lh-panel--lift lh-stat${accent ? " lh-panel--accent" : ""}`}
    >
      <div className="lh-stat-top">
        <span className="lh-stat-label">{title}</span>
        <span className="lh-icon-chip">
          <Icon size={18} strokeWidth={1.8} />
        </span>
      </div>
      <div>
        <p className="lh-stat-value">{value}</p>
        <p className="lh-stat-note">{note}</p>
      </div>
    </div>
  );
}

export default BusinessOverview;
