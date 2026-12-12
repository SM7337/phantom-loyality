import { useEffect, useState } from "react";
import { Link, Navigate, NavLink, Outlet, useLocation } from "react-router";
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

// TODO: GET the businesses this cashier is enrolled in
const SAMPLE_EMPLOYERS = [
  { _id: "b1", businessName: "Lanka Coffee House", role: "Cashier" },
  { _id: "b2", businessName: "Negombo Bakery", role: "Cashier" },
  { _id: "b3", businessName: "Ceylon Spice Mart", role: "Cashier" },
];

export default function CashierDashboard() {
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false); // mobile sidebar
  const [hover, setHover] = useState(null); // workspace switcher hover/focus
  const { pathname } = useLocation();

  const [employers] = useState(SAMPLE_EMPLOYERS); // TODO: replace with the API result
  const [selectedId, setSelectedId] = useState(() =>
    localStorage.getItem("cashierBusinessId"),
  );
  const current = employers.find((b) => b._id === selectedId) ?? employers[0];

  const select = (id) => {
    setSelectedId(id);
    localStorage.setItem("cashierBusinessId", id);
  };

  // close the mobile sidebar after changing page, or with Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  if (loading)
    return (
      <div id="dash">
        <p className="mn mut">Loading your workspace...</p>
      </div>
    );
  if (!user) return <Navigate to="/login" replace />;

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
        <Link to="/cashier/employers" className="me biz">
          <small>Current employer</small>
          <b>{current?.businessName ?? "No employer yet"}</b>
        </Link>
        <div className="me">
          <b>{user.name || user.email}</b>
          <span className={`bd`}>CASHIER</span>
        </div>
      </aside>

      <main className="mn" key={pathname}>
        <Outlet context={{ employers, current, select }} />
      </main>
    </div>
  );
}
