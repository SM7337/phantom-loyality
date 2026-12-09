import { NavLink } from "react-router";
import { LogOut, Swords } from "lucide-react";
import { useAuth } from "../context/useAuth";

const tabs = [
  { name: "Business", path: "/business" },
  { name: "Cashier", path: "/cashier" },
  { name: "User", path: "/user" },
];

export default function Navbar() {
  const { logout } = useAuth();

  return (
    <header className="h-20 bg-[#111816] border-b border-white/10 px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Swords className="text-emerald-500" size={25} />
        <span className="font-bold tracking-widest">
          PHANTOM <span className="text-emerald-500">LOYALTY</span>
        </span>
      </div>

      <nav className="flex gap-3">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            end
            className={({ isActive }) =>
              `px-5 py-2 rounded-lg text-sm transition ${
                isActive
                  ? "bg-emerald-500 text-black font-semibold"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            {tab.name}
          </NavLink>
        ))}
      </nav>

      <button onClick={logout} className="text-gray-400 hover:text-red-400">
        <LogOut size={20} />
      </button>
    </header>
  );
}
