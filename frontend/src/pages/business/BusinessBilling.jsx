import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { Top, Badge, Table } from "./BusinessPages";
import { useNotifications } from "../../context/useNotifications";
import { apiFetch } from "../../context/apiRequests";

/* ---------- Billing ---------- */

const RANK = { free: 0, premium: 1, enterprise: 2 };
const PLANS = {
  free: {
    label: "Free",
    price: "0 LKR",
    businesses: "3",
    customers: "100",
    messaging: false,
    analytics: false,
    support: false,
  },
  premium: {
    label: "Premium",
    price: "10,000 LKR/mo",
    businesses: "10",
    customers: "10,000",
    messaging: true,
    analytics: true,
    support: false,
  },
  enterprise: {
    label: "Enterprise",
    price: "Custom",
    businesses: "Unlimited",
    customers: "Unlimited",
    messaging: true,
    analytics: true,
    support: true,
  },
};

// The user's payments from Polar. null means it failed.
async function fetchHistory() {
  try {
    const response = await fetch("/api/payments/history", {
      credentials: "include",
    });
    if (!response.ok) return null;
    return (await response.json()).payments ?? [];
  } catch {
    return null;
  }
}

const formatMoney = (amount, currency) => {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency.toUpperCase(),
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currency.toUpperCase()}`;
  }
};

const formatDate = (iso) =>
  new Date(iso).toLocaleString("en-LK", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

async function post(url, body) {
  const response = await apiFetch(url, {
    method: "POST",
    credentials: "include", // send the login cookie, same as the rest of the app
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(data.message || data.error || "Request failed");
  return data;
}

export default function BusinessBilling() {
  const { notify } = useNotifications();
  const { userData, refreshUserData } = useOutletContext();
  const sub = userData?.thisUser; // { plan, cancelAtPeriodEnd, currentPeriodEnd, ... }
  const [payments, setPayments] = useState(null); // null = still loading
  const [paymentsFailed, setPaymentsFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  const plan = sub?.plan in PLANS ? sub.plan : "free";

  // Coming back from Polar (?polar=success) the webhook can arrive a few seconds late, so refresh the data
  // a few times (max 8, 2s apart) until the plan is no longer free. It never refreshes on a normal visit.
  // The attempts left live in sessionStorage so a remount can't restart it.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("polar")) {
      sessionStorage.setItem("polarPoll", "8");
      window.history.replaceState(null, "", window.location.pathname); // a reload must not start it again
    }

    const left = Number(sessionStorage.getItem("polarPoll") ?? 0);
    if (left <= 0 || plan !== "free") {
      sessionStorage.removeItem("polarPoll");
      return;
    }

    const id = setTimeout(async () => {
      sessionStorage.setItem("polarPoll", String(left - 1));
      await refreshUserData?.();
    }, 2000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [plan, userData]);

  // Payment history: load when the page opens and again whenever the plan changes (a new order just arrived)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const list = await fetchHistory();
      if (cancelled) return;
      setPaymentsFailed(list === null);
      setPayments(list ?? []);
    })();
    return () => {
      cancelled = true;
    };
  }, [plan]);

  const ending = plan !== "free" && Boolean(sub?.cancelAtPeriodEnd); // cancellation already scheduled
  const periodEnd = sub?.currentPeriodEnd
    ? new Date(sub.currentPeriodEnd).toLocaleDateString("en-LK", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  const upgrade = async () => {
    setBusy(true);
    try {
      const data = await post("/api/payments/checkout", {
        returnPath: window.location.pathname + window.location.search,
      });
      window.location.href = data.checkoutUrl; // leaves the page, so busy stays on
    } catch (error) {
      console.error("Upgrade failed:", error);
      notify(error.message || "Payment failed");
      setBusy(false);
    }
  };

  const cancel = async () => {
    setBusy(true);
    try {
      const data = await post("/api/payments/cancel", {});
      notify(data.message || "Subscription cancelled");
      setConfirmingCancel(false);
      await refreshUserData?.(); // thisUser now has cancelAtPeriodEnd = true
    } catch (error) {
      console.error("Cancel failed:", error);
      notify(error.message || "Could not cancel the subscription");
    } finally {
      setBusy(false);
    }
  };

  const choosePlan = (key) => {
    if (key === plan) {
      if (plan !== "free" && !ending) setConfirmingCancel(true);
      return;
    }
    if (key === "premium" && plan === "free") return upgrade();
    if (key === "enterprise") {
      // TODO: open your contact / sales flow
      notify("Please contact us for Enterprise pricing");
    }
  };

  const buttonLabel = (key) => {
    if (key === plan) {
      if (plan === "free") return "Current plan";
      return ending ? "Cancellation scheduled" : "Cancel subscription";
    }
    if (key === "enterprise") return "Contact sales";
    if (RANK[key] < RANK[plan])
      return key === "free" ? "Cancel to switch to Free" : "Lower tier";
    return "Upgrade";
  };

  const disabled = (key) =>
    busy ||
    key === "free" ||
    (key === plan && ending) ||
    (key !== plan && RANK[key] < RANK[plan]);

  return (
    <>
      <Top kicker="Your account" title="Billing">
        <Badge tone={plan === "free" ? "y" : ""}>{PLANS[plan].label}</Badge>
      </Top>
      <div className="g g3">
        {Object.entries(PLANS).map(([key, p]) => (
          <div className={`cd ${key === plan ? "cur" : ""}`} key={key}>
            <h3>
              {p.label} · {p.price}
            </h3>
            <p className="mut">
              {key === plan
                ? plan === "free"
                  ? "Your current plan"
                  : ending
                    ? `Cancels on ${periodEnd ?? "the end of the period"}`
                    : `Active${periodEnd ? ` · renews ${periodEnd}` : ""}`
                : " "}
            </p>
            <ul className="fl">
              <li>{p.businesses} businesses</li>
              <li>{p.customers} customers</li>
              <li className={p.messaging ? "" : "no"}>SMS messaging</li>
              <li className={p.analytics ? "" : "no"}>Advanced analytics</li>
              <li className={p.support ? "" : "no"}>Priority support</li>
            </ul>

            {key === plan && plan !== "free" && confirmingCancel ? (
              <span className="row" style={{ flexWrap: "nowrap" }}>
                <button
                  type="button"
                  className="btn no"
                  disabled={busy}
                  onClick={cancel}
                >
                  {busy ? "Cancelling..." : "Confirm cancel"}
                </button>
                <button
                  type="button"
                  className="btn o"
                  disabled={busy}
                  onClick={() => setConfirmingCancel(false)}
                >
                  Keep plan
                </button>
              </span>
            ) : (
              <button
                type="button"
                className={`btn ${key === plan ? "o" : ""}`}
                disabled={disabled(key)}
                onClick={() => choosePlan(key)}
              >
                {busy && key === "premium" && plan === "free"
                  ? "Redirecting..."
                  : buttonLabel(key)}
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="cd">
        <h3>Payment history</h3>
        {payments === null ? (
          <p className="mut">Loading payments...</p>
        ) : paymentsFailed ? (
          <p role="alert" className="mut">
            Couldn’t load your payment history.
          </p>
        ) : (
          <Table
            head={["Date", "Description", "Amount", "Status"]}
            empty="No payments yet"
            rows={payments.map((p) => [
              p.id,
              formatDate(p.createdAt),
              p.description,
              formatMoney(p.amount, p.currency),
              <Badge
                tone={
                  p.status === "paid" ? "" : p.status === "pending" ? "y" : "r"
                }
              >
                {p.status.replace("_", " ").toUpperCase()}
              </Badge>,
            ])}
          />
        )}
      </div>
    </>
  );
}
