import {
  Store,
  Users,
  Award,
  TrendingUp,
  Plus,
  ChevronRight,
} from "lucide-react";

import { useNavigate } from "react-router";

function BusinessOverview() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Heading */}
      <div>
        <p className="text-emerald-500 text-xs font-semibold tracking-[0.2em] mb-2">
          BUSINESS WORKSPACE
        </p>

        <h1 className="text-3xl font-bold">Overview</h1>

        <p className="text-gray-400 mt-2 text-sm">
          Manage your businesses and monitor their performance.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Total Businesses"
          value="0"
          icon={Store}
          description="Registered businesses"
        />

        <StatCard
          title="Total Customers"
          value="0"
          icon={Users}
          description="Across all businesses"
        />

        <StatCard
          title="Loyalty Points"
          value="0"
          icon={Award}
          description="Points issued"
        />

        <StatCard
          title="Growth"
          value="0%"
          icon={TrendingUp}
          description="Compared to last month"
        />
      </div>

      {/* Business Management */}
      <section className="bg-[#111816] border border-white/10 rounded-xl p-6">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold">Business Management</h2>

            <p className="text-sm text-gray-500 mt-1">
              Manage your registered businesses.
            </p>
          </div>

          <button
            onClick={() => navigate("/business/businesses")}
            className="text-sm text-emerald-400 hover:text-emerald-300 flex items-center gap-2 transition"
          >
            View all <ChevronRight size={16} />
          </button>
        </div>

        <div className="border border-dashed border-white/10 rounded-xl py-12 flex flex-col items-center text-center">
          <div className="bg-emerald-500/10 p-4 rounded-xl mb-4">
            <Store size={28} className="text-emerald-500" />
          </div>

          <h3 className="font-semibold text-white">Manage your businesses</h3>

          <p className="text-gray-500 text-sm mt-2 max-w-sm">
            View your registered businesses, manage their details and configure
            their loyalty programs.
          </p>

          <button
            onClick={() => navigate("/business/businesses")}
            className="mt-6 flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-5 py-3 rounded-lg text-sm transition"
          >
            <Plus size={17} />
            View Businesses
          </button>
        </div>
      </section>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, description }) {
  return (
    <div className="bg-[#111816] border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-400">{title}</p>
        <Icon size={20} className="text-emerald-500" />
      </div>

      <h3 className="text-3xl font-bold mt-5">{value}</h3>

      <p className="text-xs text-gray-500 mt-2">{description}</p>
    </div>
  );
}

export default BusinessOverview;
