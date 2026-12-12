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
  Gift,
  Home,
  LayoutDashboard,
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
  ["overview", "Overview", LayoutDashboard],
  ["businesses", "Businesses", Store],
  ["purchases", "Purchases", ShoppingCart],
  ["rewards", "Rewards", Gift],
  ["redeems", "Redeems", RotateCcw],
];

// TODO: GET the businesses this user is registered at as a loyalty customer (with their points and total spending there)
const SAMPLE_MEMBERSHIPS = [
  {
    _id: "b1",
    businessName: "Lanka Coffee House",
    points: 240,
    spent: 24000,
    joined: "Oct 2026",
  },
  {
    _id: "b2",
    businessName: "Negombo Bakery",
    points: 95,
    spent: 9500,
    joined: "Nov 2026",
  },
  {
    _id: "b3",
    businessName: "Ceylon Spice Mart",
    points: 410,
    spent: 41000,
    joined: "Sep 2026",
  },
];

export default function UserDashboard() {
  const { userData, isLoading } = useOutletContext;
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false); // mobile sidebar
  const [hover, setHover] = useState(null); // workspace switcher hover/focus
  const { pathname } = useLocation();

  const [memberships, setMemberships] = useState(SAMPLE_MEMBERSHIPS); // TODO: replace with the API result
  const [selectedId, setSelectedId] = useState(() =>
    localStorage.getItem("userBusinessId"),
  );
  const [scope, setScopeState] = useState(
    () => localStorage.getItem("userOverviewScope") ?? "current",
  ); // "current" | "all"
  const current =
    memberships.find((b) => b._id === selectedId) ?? memberships[0];
  const scopeIds =
    scope === "all"
      ? memberships.map((b) => b._id)
      : current
        ? [current._id]
        : [];

  const select = (id) => {
    setSelectedId(id);
    localStorage.setItem("userBusinessId", id);
  };

  const setScope = (value) => {
    setScopeState(value);
    localStorage.setItem("userOverviewScope", value);
  };

  // Screen-only update after a reward is claimed.
  // TODO: remove this once you refetch the memberships from your API after a claim
  const adjustPoints = (id, delta) =>
    setMemberships((list) =>
      list.map((b) => (b._id === id ? { ...b, points: b.points + delta } : b)),
    );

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
  const pos = hover ?? 2;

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
          <NavLink key={to} to={`/dashboard/user/${to}`} className="nv">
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
              aria-current={i === 2 ? "page" : undefined}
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
        <Link to="/user/businesses" className="me biz">
          <small>Current business</small>
          <b>{current?.businessName ?? "No business yet"}</b>
          {current && (
            <span className="bd">
              {current.points.toLocaleString("en-US")} points
            </span>
          )}
        </Link>
        <div className="me">
          <b>{user.name || user.email}</b>Loyalty member
        </div>
      </aside>

      <main className="mn" key={pathname}>
        <Outlet
          context={{
            memberships,
            current,
            select,
            adjustPoints,
            scope,
            setScope,
            scopeIds,
          }}
        />
      </main>
    </div>
  );
}
