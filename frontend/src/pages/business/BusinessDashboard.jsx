import { useEffect, useState } from "react";
import { Link, Navigate, NavLink, Outlet, useLocation } from "react-router";
import {
  CreditCard,
  Gift,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  ShoppingCart,
  SlidersHorizontal,
  Store,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "../../context/useAuth";
import { PLANS } from "./BusinessPages";

const NAV = [
  ["overview", "Overview", LayoutDashboard],
  ["businesses", "Businesses", Store],
  ["purchases", "Purchases", ShoppingCart],
  ["customers", "Customers", Users],
  ["rewards", "Rewards", Gift],
  ["rules", "Point rules", SlidersHorizontal],
  ["messages", "Messages", MessageSquare],
  ["billing", "Billing", CreditCard],
];

// workspace switcher (index 0 = this workspace)
const WORKSPACES = [
  ["Business", "/dashboard/business/overview"],
  ["Cashier", "/cashier"],
  ["User", "/user"],
];

export default function BusinessDashboard() {
  const { user, loading, logout } = useAuth();
  const [open, setOpen] = useState(false); // mobile sidebar
  const [hover, setHover] = useState(null); // workspace switcher hover/focus
  const { pathname } = useLocation();

  const [businesses, setBusinesses] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(() =>
    localStorage.getItem("businessId"),
  );
  const [scope, setScopeState] = useState(
    () => localStorage.getItem("overviewScope") ?? "current",
  ); // "current" | "all"
  const current = businesses.find((b) => b._id === selectedId) ?? businesses[0];
  const scopeIds =
    scope === "all"
      ? businesses.map((b) => b._id)
      : current
        ? [current._id]
        : [];

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      try {
        // TODO: check this. Your AuthProvider logs in with cookies and never saves a "token".
        const token = localStorage.getItem("token");
        const response = await fetch("/api/business/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();
        if (!response.ok)
          throw new Error(data.message || "Failed to fetch businesses");
        setBusinesses(data.businesses || []);
        setError("");
      } catch (err) {
        setError(err.message);
      } finally {
        setFetching(false);
      }
    };
    load();
  }, [user]);

  const select = (id) => {
    setSelectedId(id);
    localStorage.setItem("businessId", id);
  };

  const setScope = (value) => {
    setScopeState(value);
    localStorage.setItem("overviewScope", value);
  };

  const addBusiness = (name) => {
    // TODO: POST { businessName: name } to your API and add the business it returns instead
    const business = {
      _id: `local-${Date.now()}`,
      businessName: name,
      plan: "free",
    };
    setBusinesses((list) => [...list, business]);
  };

  const renameBusiness = (id, name) => {
    // TODO: PATCH { businessName: name } to your API for this id
    setBusinesses((list) =>
      list.map((b) => (b._id === id ? { ...b, businessName: name } : b)),
    );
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
  const planKey = current?.plan in PLANS ? current.plan : "free";
  const pos = hover ?? 0;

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
          <NavLink key={to} to={`/dashboard/business/${to}`} className="nv">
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
              aria-current={i === 0 ? "page" : undefined}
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
        <Link to="/dashboard/business/businesses" className="me biz">
          <small>Current business</small>
          <b>
            {current?.businessName ??
              (fetching ? "Loading..." : "No business yet")}
          </b>
          {current && (
            <span className={`bd ${planKey === "free" ? "y" : ""}`}>
              {PLANS[planKey].label} plan
            </span>
          )}
        </Link>
        <div className="me">
          <b>{user.name || user.email}</b>Business owner
        </div>
      </aside>

      <main className="mn" key={pathname}>
        <Outlet
          context={{
            businesses,
            current,
            fetching,
            error,
            select,
            addBusiness,
            renameBusiness,
            scope,
            setScope,
            scopeIds,
          }}
        />
      </main>
    </div>
  );
}
