import { Link, Navigate, useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";
import {
  Store,
  ShoppingCart,
  User,
  ArrowUpRight,
  LogOut,
  Swords,
  Sparkles,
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
    icon: User,
    path: "/user",
  },
];

function Dashboard() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-secondary/60">
        <span className="mr-3 size-4 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
        Loading your workspace...
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="grid-glow pointer-events-none absolute inset-x-0 top-0 h-[560px]"
      />
      <header className="relative z-10 border-b border-outline-variant/70 px-5 sm:px-8">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
              <Swords size={19} />
            </span>
            <span className="text-sm font-semibold tracking-[0.13em]">
              PHANTOM<span className="text-primary">.</span>
            </span>
          </Link>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-secondary/65 transition hover:bg-surface-container hover:text-error"
          >
            <LogOut size={16} />{" "}
            <span className="hidden sm:inline">Log out</span>
          </button>
        </div>
      </header>

      <main className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="fade-up mb-10 sm:mb-12">
          <p className="eyebrow flex items-center gap-2">
            <Sparkles size={13} /> Your workspace
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
            Welcome back, {user.name || user.username}.
          </h1>
          <p className="mt-3 text-sm text-secondary/60 sm:text-base">
            Choose a workspace to get where you’re going.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {workspaces.map((workspace) => {
            const Icon = workspace.icon;

            return (
              <button
                key={workspace.path}
                onClick={() => navigate(workspace.path)}
                className="surface-card group text-left p-6 transition duration-200 hover:-translate-y-1 hover:border-primary/35 sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-on-primary">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <ArrowUpRight
                    className="text-secondary/35 transition group-hover:text-primary"
                    size={19}
                  />
                </div>
                <h2 className="mt-8 text-lg font-semibold">
                  {workspace.title}
                </h2>
                <p className="mt-2 min-h-12 text-sm leading-6 text-secondary/60">
                  {workspace.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs font-medium text-primary">
                  Open workspace{" "}
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
