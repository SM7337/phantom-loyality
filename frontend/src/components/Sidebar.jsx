import { NavLink } from "react-router";
import {
  LayoutDashboard,
  Store,
  Users,
  Award,
  CreditCard,
  Settings,
} from "lucide-react";

const menus = {
  business: [
    { name: "Overview", path: "overview", icon: LayoutDashboard },
    { name: "Businesses", path: "businesses", icon: Store },
    { name: "Customers", path: "customers", icon: Users },
    { name: "Loyalty Program", path: "loyalty", icon: Award },
    { name: "Subscription", path: "subscription", icon: CreditCard },
    { name: "Settings", path: "settings", icon: Settings },
  ],
};

export default function Sidebar({ type }) {
  return (
    <aside className="w-64 min-h-[calc(100vh-80px)] bg-[#111816] border-r border-white/10 p-5">
      <p className="text-xs text-gray-500 tracking-widest mb-6 px-3">
        {type.toUpperCase()} WORKSPACE
      </p>

      <nav className="space-y-2">
        {menus[type]?.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                  isActive
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
