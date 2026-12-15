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
  UserCheck,
  RotateCcw,
} from "lucide-react";
import { useAuth } from "../../context/useAuth";
import { useNotifications } from "../../context/useNotifications";

import { WORKSPACES } from "../Workspaces";

const NAV = [
  ["overview", "Overview", LayoutDashboard],
  ["businesses", "Businesses", Store],
  ["cashiers", "Cashiers", UserCheck],
  ["purchases", "Purchases", ShoppingCart],
  ["customers", "Customers", Users],
  ["rewards", "Rewards", Gift],
  ["redeems", "Redeems", RotateCcw],
  ["rules", "Point rules", SlidersHorizontal],
  ["messages", "Messages", MessageSquare],
  ["billing", "Billing", CreditCard],
];

export default function BusinessDashboard() {
  const { notify } = useNotifications();
  const {
    user,
    logout,
    newBusiness,
    updateBusinessName,
    createCashier,
    deleteCashier,
  } = useAuth();
  const { userData, refreshUserData, isLoading } = useOutletContext();

  const [selectedBusinessId, setSelectedBusinessId] = useState(null);

  const [open, setOpen] = useState(false); // mobile sidebar
  const [hover, setHover] = useState(null); // workspace switcher hover/focus
  const { pathname } = useLocation();

  const [scope, setScopeState] = useState("current"); // "current" | "all"

  // close the mobile sidebar after changing page, or with Escape
  useEffect(() => {
    const fn = () => setOpen(false);
    fn();
  }, [pathname]);
  useEffect(() => {
    if (!user) return;
    refreshUserData();
  }, [user, refreshUserData]);

  const setScope = (value) => {
    setScopeState(value);
  };

  const addBusiness = async (name) => {
    try {
      const result = await newBusiness(name);

      notify(result.message);

      await refreshUserData();

      return result;
    } catch (error) {
      console.error("Failed to create business:", error);
      notify(error.message);
      throw error;
    }
  };

  const renameBusiness = async (id, name) => {
    try {
      const result = await updateBusinessName(id, name);

      notify(result.message);

      await refreshUserData();

      return result;
    } catch (error) {
      console.error("Failed to rename business:", error);
      throw error;
    }
  };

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

  const current =
    userData?.businesses?.find(
      (business) => business._id === selectedBusinessId,
    ) ?? userData?.businesses?.[0];

  const addCashier = async (username) => {
    try {
      const result = await createCashier(current._id, username);

      await refreshUserData();

      return { success: true, message: result.message };
    } catch (error) {
      console.error("Failed to add cashier:", error);
      return { success: false, message: error.message };
    }
  };

  const fireCashier = async (cid) => {
    try {
      const result = await deleteCashier(cid);

      await refreshUserData();

      return { success: true, message: result.message };
    } catch (error) {
      console.error("Failed to fire cashier:", error);
      return { success: false, message: error.message };
    }
  };

  const scopeIds =
    scope === "all"
      ? userData.businesses.map((business) => business._id)
      : current
        ? [current._id]
        : [];

  const logo = (
    <div className="lg">
      PHANTOM <b>LOYALTY</b>
    </div>
  );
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
        {NAV.filter(([to]) => {
          if (!userData?.businesses?.length) {
            return to === "businesses";
          }
          return true;
        }).map(([to, label, Icon]) => (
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
              (isLoading ? "Loading..." : "No business yet")}
          </b>
          {/* {current && (

          )} */}
        </Link>
        <div className="me">
          <b>{user.name || user.email}</b>
          {/* add className y for free */}
          <span
            className={`bd ${userData.thisUser.plan === "premium" ? "" : "y"}`}
          >
            {userData.thisUser.plan === "premium" ? "PREMIUM" : "FREE"}
          </span>
        </div>
      </aside>

      <main className="mn" key={pathname}>
        <Outlet
          context={{
            userData,
            current,
            addBusiness,
            addCashier,
            renameBusiness,
            scope,
            setScope,
            isLoading,
            selectedBusinessId,
            setSelectedBusinessId,
            fireCashier,
            refreshUserData,
            scopeIds,
          }}
        />
      </main>
    </div>
  );
}
