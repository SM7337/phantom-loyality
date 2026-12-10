import { NavLink } from "react-router";
import {
  LayoutDashboard,
  Store,
} from "lucide-react";

const menus = {
  business: [
    { name: "Overview", path: "overview", icon: LayoutDashboard },
    { name: "Businesses", path: "businesses", icon: Store },
  ],
  cashier: [
    { name: "Overview", path: ".", icon: LayoutDashboard },
  ],
  user: [
    { name: "Overview", path: ".", icon: LayoutDashboard },
  ],
};

export default function Sidebar({ type }) {
  const label = type === "user" ? "customer" : type;

  return (
    <aside className="w-full shrink-0 border-b border-outline-variant/70 bg-surface-container-low/50 p-3 lg:min-h-[calc(100vh-68px)] lg:w-60 lg:border-b-0 lg:border-r lg:p-5">
      <p className="mb-3 hidden px-3 pt-2 text-[10px] font-semibold tracking-[0.16em] text-secondary/50 lg:block">
        {label.toUpperCase()} WORKSPACE
      </p>

      <nav aria-label={`${label} workspace`} className="flex gap-1 overflow-x-auto lg:flex-col lg:gap-1.5">
        {menus[type]?.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors lg:px-3 ${
                  isActive
                    ? "border border-primary/20 bg-primary/10 text-primary shadow-[inset_3px_0_0_#3ef2a8]"
                    : "border border-transparent text-secondary/65 hover:bg-surface-container-high hover:text-on-surface"
                }`
              }
            >
              <Icon size={17} strokeWidth={1.8} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
