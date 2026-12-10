import { NavLink } from "react-router";
import { LogOut, Swords, Store, ShoppingCart, User } from "lucide-react";
import { useAuth } from "../context/useAuth";

const tabs = [
  { name: "Business", path: "/business", icon: Store },
  { name: "Cashier", path: "/cashier", icon: ShoppingCart },
  { name: "Customer", path: "/user", icon: User },
];

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-background/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-5">
        <NavLink to="/dashboard" className="flex shrink-0 items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <Swords size={19} strokeWidth={1.8} />
          </span>
          <span className="text-sm font-semibold tracking-[0.12em] text-on-surface">
            PHANTOM<span className="text-primary">.</span>
          </span>
        </NavLink>

        <nav aria-label="Workspaces" className="flex items-center gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <NavLink
                key={tab.path}
                to={tab.path}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm flex items-center gap-2 ${
                    isActive
                      ? "bg-surface-container-high text-on-surface"
                      : "text-secondary/70 hover:bg-surface-container text-on-surface"
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="leading-[0] hidden sm:block">{tab.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden max-w-36 truncate text-sm text-secondary/80 md:block">
            {user?.name || user?.username || "Your account"}
          </span>
          <button
            type="button"
            onClick={logout}
            aria-label="Log out"
            title="Log out"
            className="flex size-9 items-center justify-center rounded-lg border border-outline-variant text-secondary/80 transition hover:border-error/40 hover:bg-error/10 hover:text-error"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
