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
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Business workspace</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Overview
          </h1>
          <p className="mt-2 text-sm text-secondary/60">
            Your loyalty program, at a glance.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/business/businesses")}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant bg-surface-container px-4 py-2.5 text-sm font-medium transition hover:border-primary/30 hover:bg-surface-container-high"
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
          title="Redeemed Points"
          value="0"
          icon={TicketCheck}
          note="Points redeemed for rewards"
        />
      </div>

      <section className="surface-card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-outline-variant/70 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-sm font-semibold">Business management</h2>
            <p className="mt-1 text-xs text-secondary/55">
              A home for the businesses you manage.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("/business/businesses")}
            className="inline-flex items-center gap-1 self-start text-xs font-medium text-primary transition hover:text-on-primary-container sm:self-auto"
          >
            Business directory <ArrowRight size={14} />
          </button>
        </div>
        <div className="relative gap-6 flex flex-col sm:flex-row min-h-72 items-center justify-center overflow-hidden px-6 py-12 text-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,#81d99b0b,transparent_56%)]"
          />
          <TransactionChart />
          <LoyaltyPointsChart />
        </div>
      </section>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, note }) {
  return (
    <div className="surface-card group p-5 transition duration-200 hover:-translate-y-0.5 hover:border-primary/25">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-secondary/65">{title}</p>
        <span className="flex size-8 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-high text-primary transition group-hover:border-primary/20 group-hover:bg-primary/10">
          <Icon size={16} strokeWidth={1.8} />
        </span>
      </div>
      <p className="mt-5 text-3xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1.5 text-xs text-secondary/45">{note}</p>
    </div>
  );
}

export default BusinessOverview;
