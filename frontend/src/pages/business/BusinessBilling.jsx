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
    price: "$0",
    customers: "50",
    messaging: false,
    analytics: false,
    support: false,
  },
  premium: {
    label: "Premium",
    price: "10,000 LKR/mo",
    customers: "1,000",
    messaging: true,
    analytics: true,
    support: false,
  },
  enterprise: {
    label: "Enterprise",
    price: "Custom",
    customers: "Unlimited",
    messaging: true,
    analytics: true,
    support: true,
  },
};

// Fresh plan info straight from the server (no big dashboard refresh)
async function fetchStatus() {
  try {
    const response = await fetch("/api/payments/status", {
      credentials: "include",
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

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

export default function Billing() {
  const { notify } = useNotifications();
  const { userData, refreshUserData } = useOutletContext();
  const [status, setStatus] = useState(null); // fresh { plan, cancelAtPeriodEnd, currentPeriodEnd } from /api/payments/status
  const sub = status ?? userData?.subscription;
  const [payments, setPayments] = useState(null); // null = still loading
  const [paymentsFailed, setPaymentsFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  const plan = sub?.plan in PLANS ? sub.plan : "free";

  // Load the real plan when the page opens. Coming back from Polar (?polar=success) the webhook can arrive
  // a few seconds late, so keep checking (max 8 times, 2s apart) until the plan is no longer free.
  // Then refresh the rest of the dashboard ONCE. Progress lives in sessionStorage so a remount can't restart it.
  useEffect(() => {
    let cancelled = false;

    const loadPayments = async () => {
      const list = await fetchHistory();
      if (cancelled) return;
      setPaymentsFailed(list === null);
      setPayments(list ?? []);
    };

    if (new URLSearchParams(window.location.search).has("polar")) {
      sessionStorage.setItem("polarPoll", "8");
      window.history.replaceState(null, "", window.location.pathname); // a reload must not start it again
    }

    (async () => {
      let left = Number(sessionStorage.getItem("polarPoll") ?? 0);
      loadPayments(); // show the history right away, don't wait for the polling
      let data = await fetchStatus();

      while (!cancelled && data?.plan === "free" && left > 0) {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        if (cancelled) return;
        left -= 1;
        sessionStorage.setItem("polarPoll", String(left));
        data = await fetchStatus();
      }
      if (cancelled) return;

      if (data) setStatus(data);

      const wasPolling = sessionStorage.getItem("polarPoll") !== null;
      sessionStorage.removeItem("polarPoll");
      if (wasPolling) await loadPayments(); // the new order may have arrived while polling
      if (wasPolling && data && data.plan !== "free") refreshUserData?.(); // one refresh so the sidebar, limits, etc. update
    })();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      const fresh = await fetchStatus();
      if (fresh) setStatus(fresh);
      refreshUserData?.(); // let the rest of the dashboard catch up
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
    return "Upgrade with Polar checkout";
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
                {p.status.replace("_", " ")}
              </Badge>,
            ])}
          />
        )}
      </div>
    </>
  );
}
