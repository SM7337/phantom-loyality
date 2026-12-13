import { useEffect, useState } from "react";
import {
  Link,
  Navigate,
  NavLink,
  Outlet,
  useLocation,
  useOutletContext,
} from "react-router";
import {
  Home,
  LogOut,
  Menu,
  RotateCcw,
  ShoppingCart,
  Store,
  X,
} from "lucide-react";
import { useAuth } from "../../context/useAuth";
import { WORKSPACES } from "../Workspaces";

const NAV = [
  ["employers", "Employers", Store],
  ["purchases", "Purchases", ShoppingCart],
  ["redeems", "Redeems", RotateCcw],
];

export default function CashierDashboard() {
  const { userData, refreshUserData, isLoading } = useOutletContext();
  const { user, logout, newPurchase } = useAuth();
  const [open, setOpen] = useState(false); // mobile sidebar
  const [hover, setHover] = useState(null); // workspace switcher hover/focus
  const { pathname } = useLocation();

  const [selectedId, setSelectedId] = useState(0);

  const select = (id) => {
    setSelectedId(id);
  };

  // close the mobile sidebar after changing page, or with Escape
  useEffect(() => {
    const fn = () => setOpen(false);
    fn();
  }, [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  const employers = userData?.employers;

  const current = employers.find((b) => b._id === selectedId) ?? employers[0];

  const recordPurchase = async (data) => {
    try {
      const result = await newPurchase(data);

      await refreshUserData();

      return { success: true, message: result.message };
    } catch (error) {
      console.error("Failed to record purchase:", error);
      return { success: false, message: error.message };
    }
  };

  if (isLoading)
    return (
      <div id="dash">
        <p className="mn mut">Loading your workspace...</p>
      </div>
    );
  if (!user) return <Navigate to="/" replace />;

  const logo = (
    <div className="lg">
      PHANTOM <b>LOYALTY</b>
    </div>
  );
  const pos = hover ?? 1;

  return (
    <div id="dash">
      <header className="bar-m">
        <button
          type="button"
          className="icb"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <Menu />
        </button>
        {logo}
      </header>
      {open && (
        <button
          type="button"
          className="shade"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        />
      )}

      <aside className={`sb ${open ? "open" : ""}`}>
        <div className="row" style={{ flexWrap: "nowrap" }}>
          {logo}
          <button
            type="button"
            className="icb only-m"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>
        {NAV.map(([to, label, Icon]) => (
          <NavLink key={to} to={`/dashboard/cashier/${to}`} className="nv">
            <Icon />
            {label}
          </NavLink>
        ))}

        {/* animated workspace switcher */}
        <nav
          className="ws sp"
          aria-label="Switch workspace"
          onMouseLeave={() => setHover(null)}
        >
          <span
            className="ws-i"
            style={{ transform: `translateX(${pos * 100}%)` }}
            aria-hidden="true"
          />
          {WORKSPACES.map(([label, to], i) => (
            <Link
              key={to}
              to={to}
              className={pos === i ? "on" : ""}
              aria-current={i === 1 ? "page" : undefined}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link to="/" className="nv">
          <Home />
          Back to site
        </Link>
        <button type="button" className="nv" onClick={logout}>
          <LogOut />
          Sign out
        </button>
        <Link to="/dashboard/cashier/employers" className="me biz">
          <small>Current employer</small>
          <b>{current?.name ?? "No employer yet"}</b>
        </Link>
        <div className="me">
          <b>{user.name || user.email}</b>
          <span className={`bd`}>CASHIER</span>
        </div>
      </aside>

      <main className="mn" key={pathname}>
        <Outlet
          context={{
            userData,
            current,
            select,
            recordPurchase,
            refreshUserData,
          }}
        />
      </main>
    </div>
  );
}
