import { Link, Navigate, useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";
import { Store, ShoppingCart, User, ArrowUpRight, LogOut } from "lucide-react";

const workspaces = [
  {
    title: "Business",
    description: "Manage businesses, subscriptions and loyalty programs.",
    icon: Store,
    path: "/business",
    featured: true,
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
      <div className="lh-app flex items-center justify-center text-sm text-secondary/70">
        <span className="mr-3 size-4 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
        Loading your workspace...
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="lh-app overflow-hidden">
      <div className="lh-roundel" aria-hidden="true">
        <svg viewBox="0 0 150 150">
          <defs>
            <path
              id="lh-app-roundel-path"
              d="M75,75 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0"
            />
          </defs>
          <text>
            <textPath href="#lh-app-roundel-path">
              EARN • REDEEM • REPEAT • EARN • REDEEM • REPEAT •
            </textPath>
          </text>
        </svg>
        360
      </div>

      <header className="lh-wrap relative z-10 flex items-center justify-between py-6">
        <Link to="/" className="lh-logo" aria-label="Phantom 360 home">
          PHANTOM<b>360</b>
        </Link>
        <button
          type="button"
          onClick={logout}
          className="lh-button lh-button--outline lh-button--sm"
        >
          <LogOut size={15} /> Log out
        </button>
      </header>

      <main className="lh-wrap relative z-10 pb-24 pt-14 sm:pt-20">
        <p className="lh-app-kicker">Your workspace</p>
        <h1 className="lh-app-title">
          Welcome back,
          <br />
          <em>{user.name || user.username}.</em>
        </h1>
        <p className="lh-app-sub">Pick a workspace and jump straight in.</p>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {workspaces.map(
            ({ title, description, icon: Icon, path, featured }) => (
              <button
                key={path}
                type="button"
                onClick={() => navigate(path)}
                className={`lh-space lh-panel lh-panel--lift${featured ? " lh-panel--glow" : ""}`}
              >
                <span className="lh-space-icon">
                  <Icon size={24} strokeWidth={1.7} />
                </span>
                <span>
                  <span className="lh-space-title">{title}</span>
                  <span className="lh-space-desc">{description}</span>
                  <span className="lh-space-cta">
                    Open workspace <ArrowUpRight size={16} />
                  </span>
                </span>
              </button>
            ),
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
