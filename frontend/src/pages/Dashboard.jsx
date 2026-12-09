import { Navigate, useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";
import {
  Store,
  ShoppingCart,
  Users,
  ArrowUpRight,
  LogOut,
  Swords,
} from "lucide-react";

const workspaces = [
  {
    title: "Business",
    description: "Manage businesses, subscriptions and loyalty programs.",
    icon: Store,
    path: "/business",
  },
  {
    title: "Cashier",
    description: "Manage customer purchases and loyalty transactions.",
    icon: ShoppingCart,
    path: "/cashier",
  },
  {
    title: "User",
    description: "Explore loyalty cards, rewards and purchase history.",
    icon: Users,
    path: "/user",
  },
];

function Dashboard() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white">
      {/* Header */}
      <header className="border-b border-white/10 px-8 py-5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500/10 p-3 rounded-xl">
            <Swords className="text-emerald-500" size={24} />
          </div>
          <div>
            <h1 className="font-bold tracking-widest">
              PHANTOM <span className="text-emerald-500">LOYALTY</span>
            </h1>
            <p className="text-xs text-gray-500 tracking-widest">
              EARN. COLLECT. REDEEM. ASCEND.
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition"
        >
          <LogOut size={18} />
          <span className="text-sm">Log out</span>
        </button>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-12">
          <p className="text-emerald-500 text-sm font-semibold tracking-widest mb-3">
            YOUR WORKSPACE
          </p>

          <h2 className="text-4xl font-bold">Welcome back, {user.name}.</h2>

          <p className="text-gray-400 mt-3">Select a workspace to continue.</p>
        </div>

        {/* Workspace Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {workspaces.map((workspace) => {
            const Icon = workspace.icon;

            return (
              <button
                key={workspace.path}
                onClick={() => navigate(workspace.path)}
                className="group text-left bg-[#111816] border border-white/10 hover:border-emerald-500/50 rounded-2xl p-7 transition duration-300 hover:-translate-y-1"
              >
                <div className="flex justify-between items-start">
                  <div className="p-4 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition">
                    <Icon size={26} />
                  </div>

                  <ArrowUpRight
                    className="text-gray-600 group-hover:text-emerald-500 transition"
                    size={22}
                  />
                </div>

                <h3 className="text-xl font-semibold mt-8">
                  {workspace.title}
                </h3>

                <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                  {workspace.description}
                </p>

                <div className="mt-8 text-emerald-500 text-sm font-medium">
                  Open workspace →
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-16 border-t border-white/10 pt-6 text-gray-600 text-xs">
          PHANTOM LOYALTY © 2026
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
