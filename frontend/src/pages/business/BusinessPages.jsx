// UI only. Everything named SAMPLE_ is fake data: replace it with your API calls.
// Follow the pattern in BusinessList.jsx (useState + useEffect + fetch).
import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import { useAuth } from "../../context/useAuth";

/* ---------- shared pieces (also used by Overview, Dashboard and BusinessList) ---------- */
// eslint-disable-next-line react-refresh/only-export-components
export const rs = (n) => "Rs. " + n.toLocaleString("en-US");

// The three plans. Keep limits/features here so every page reads the same source.
// eslint-disable-next-line react-refresh/only-export-components
export const PLANS = {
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
    price: "$9.99/mo",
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

export const Top = ({ kicker, title, children }) => (
  <div className="top">
    <div>
      <small>{kicker}</small>
      <h1>{title}</h1>
    </div>
    <div>{children}</div>
  </div>
);

export const Badge = ({ tone = "", children }) => (
  <span className={`bd ${tone}`}>{children}</span>
);

export const Table = ({ head, rows, empty = "No records yet" }) => (
  <div className="tw">
    <table>
      <thead>
        <tr>
          {head.map((h, i) => (
            <th key={i}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length ? (
          rows.map(([id, ...cells]) => (
            <tr key={id}>
              {cells.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={head.length} className="mut">
              {empty}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

// Toggle for the Overview page: this business only, or all businesses.
// Use it as <Top ...><ScopeToggle /></Top>, then filter your Overview data with `scopeIds` from the outlet context.
export const ScopeToggle = () => {
  const { scope, setScope } = useOutletContext();
  return (
    <div className="seg" role="group" aria-label="Overview scope">
      <button
        type="button"
        className={scope === "current" ? "on" : ""}
        aria-pressed={scope === "current"}
        onClick={() => setScope("current")}
      >
        This business
      </button>
      <button
        type="button"
        className={scope === "all" ? "on" : ""}
        aria-pressed={scope === "all"}
        onClick={() => setScope("all")}
      >
        All businesses
      </button>
    </div>
  );
};

// The selected business comes from the layout. Use current._id in your API calls.
const usePlan = () => {
  const plan = useOutletContext().current?.plan;
  return plan in PLANS ? plan : "free";
};

/* ---------- Purchases (history only) ---------- */

export function Purchases() {
  const { userData, current } = useOutletContext();

  const purchases =
    userData?.businessPurchases.filter(
      (purchase) => purchase.employer._id === current._id,
    ) || [];

  return (
    <>
      <Top kicker="Business" title="Purchase history" />
      <div className="cd">
        <Table
          head={["When", "Customer", "Amount", "Points"]}
          rows={purchases.map((p) => [
            p._id,
            new Date(p.createdAt).toLocaleString("en-LK", {
              timeZone: "Asia/Colombo",
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }),
            p.customer.name,
            p.amount,
            p.details,
          ])}
        />
      </div>
    </>
  );
}

/* ---------- Customers ---------- */
// TODO: GET the customers of the selected business
const SAMPLE_CUSTOMERS = [
  { id: 1, name: "Nimali Perera", phone: "+94 77 000 1001", points: 240 },
  { id: 2, name: "Kasun Silva", phone: "+94 77 000 1002", points: 180 },
  { id: 3, name: "Ayesha Fernando", phone: "+94 77 000 1003", points: 95 },
];

export function Customers() {
  const plan = usePlan();
  const [search, setSearch] = useState("");
  const shown = SAMPLE_CUSTOMERS.filter((c) =>
    (c.name + c.phone).toLowerCase().includes(search.toLowerCase()),
  );

  const optOut = (id) => {
    // TODO: await fetch(`/api/customers/${id}/opt-out`, { method: "POST", credentials: "include" })
    console.log("opt out", id);
  };

  return (
    <>
      <Top kicker="Loyalty accounts" title="Customers">
        <Badge>
          {SAMPLE_CUSTOMERS.length} / {PLANS[plan].customers}
        </Badge>
      </Top>
      <div className="cd">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or phone"
          aria-label="Search customers"
        />
        <Table
          head={["Customer", "Phone", "Points", ""]}
          empty="No customers found"
          rows={shown.map((c) => [
            c.id,
            c.name,
            c.phone,
            <b>{c.points}</b>,
            <button
              type="button"
              className="btn s o"
              onClick={() => optOut(c.id)}
            >
              Opt out
            </button>,
          ])}
        />
      </div>
    </>
  );
}

/* ---------- Rewards (create and edit) ---------- */
// TODO: GET the rewards of the selected business
const SAMPLE_REWARDS = [
  { id: 1, name: "Free coffee", points: 100, status: "active" },
  { id: 2, name: "Rs. 250 discount", points: 250, status: "active" },
  { id: 3, name: "Free lunch", points: 500, status: "active" },
];
const BLANK = { id: null, name: "", points: "" };

export function Rewards() {
  const [rewards, setRewards] = useState(SAMPLE_REWARDS);
  const [form, setForm] = useState(BLANK);

  const save = (e) => {
    e.preventDefault();
    // TODO: POST (new) or PUT (when form.id is set) to your API, then use the saved reward it returns.
    // The two lines below only update the screen.
    const reward = {
      ...form,
      points: Number(form.points),
      id: form.id ?? Date.now(),
      status: form.status ?? "active",
    };
    setRewards(
      form.id
        ? rewards.map((r) => (r.id === form.id ? reward : r))
        : [...rewards, reward],
    );
    setForm(BLANK);
  };

  return (
    <>
      <Top kicker="Catalogue" title="Rewards" />
      <div className="g g2">
        <div className="cd">
          <Table
            head={["Reward", "Points", "Status", ""]}
            rows={rewards.map((r) => [
              r.id,
              r.name,
              r.points,
              <Badge tone={r.status === "active" ? "" : "r"}>{r.status}</Badge>,
              <button
                type="button"
                className="btn s o"
                onClick={() => setForm(r)}
              >
                Edit
              </button>,
            ])}
          />
        </div>
        <form className="cd" onSubmit={save}>
          <h3>{form.id ? "Edit reward" : "New reward"}</h3>
          <label htmlFor="rn">Name</label>
          <input
            id="rn"
            required
            minLength={2}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <label htmlFor="rp">Points required</label>
          <input
            id="rp"
            required
            type="number"
            min="1"
            step="1"
            value={form.points}
            onChange={(e) => setForm({ ...form, points: e.target.value })}
          />
          <div className="row">
            <button className="btn">
              {form.id ? "Save changes" : "Create reward"}
            </button>
            {form.id && (
              <button
                type="button"
                className="btn o"
                onClick={() => setForm(BLANK)}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </>
  );
}

/* ---------- Point rules ---------- */
export function Rules() {
  const { updatePph } = useAuth();
  const { current } = useOutletContext();

  const [pph, setPph] = useState(current.pph);
  const valid = Number(pph) > 0;

  const save = (e) => {
    e.preventDefault();
    updatePph(current._id, pph);
  };

  return (
    <>
      <Top kicker="Business settings" title="Point rules" />
      <form className="cd" style={{ maxWidth: 580 }} onSubmit={save}>
        <h3>Earn rule</h3>
        <div className="row">
          <div>
            <label htmlFor="pph">Points per 100 LKR</label>
            <input
              id="pph"
              type="number"
              min="1"
              step="1"
              required
              value={pph}
              onChange={(e) => setPph(e.target.value)}
            />
          </div>
        </div>
        <div className="calc">
          <span>A 7000 LKR purchase earns</span>
          <b>{valid ? (7000 / 100) * pph + " PTS" : "Invalid"}</b>
        </div>
        <button className="btn" onClick={save}>
          Save rule
        </button>
      </form>
    </>
  );
}

/* ---------- Messages ---------- */
// TODO: GET the message log of the selected business
const SAMPLE_MESSAGES = [
  {
    id: 1,
    when: "11 Dec 10:24",
    customer: "Nimali Perera",
    event: "purchase",
    providerId: "SMa1b2c3e",
    status: "delivered",
  },
  {
    id: 2,
    when: "10 Dec 17:05",
    customer: "Kasun Silva",
    event: "welcome",
    providerId: "SMa1b694e",
    status: "delivered",
  },
  {
    id: 3,
    when: "09 Dec 12:41",
    customer: "Ayesha Fernando",
    event: "purchase",
    providerId: "",
    status: "failed",
  },
];

export function Messages() {
  const navigate = useNavigate();
  const free = !PLANS[usePlan()].messaging;

  const retry = (id) => {
    // TODO: ask your API to resend this message
    console.log("retry", id);
  };

  return (
    <>
      <Top kicker="WhatsApp notifications" title="Messages">
        <Badge tone={free ? "y" : ""}>{free ? "Locked" : "Active"}</Badge>
      </Top>
      {free && (
        <div
          className="cd"
          style={{ marginBottom: 16, borderColor: "var(--lime)" }}
        >
          <h3>Messaging needs Premium or Enterprise</h3>
          <p className="mut" style={{ marginBottom: 14 }}>
            Messages are skipped on the Free plan. Purchases and redemptions
            still work.
          </p>
          <button
            type="button"
            className="btn"
            onClick={() => navigate("/business/billing")}
          >
            View plans
          </button>
        </div>
      )}
      <div className="cd">
        <Table
          head={[
            "When",
            "Customer",
            "Event",
            "Provider message ID",
            "Status",
            "",
          ]}
          rows={SAMPLE_MESSAGES.map((m) => [
            m.id,
            m.when,
            m.customer,
            m.event,
            m.providerId || "–",
            <Badge
              tone={
                m.status === "failed"
                  ? "r"
                  : m.status === "delivered"
                    ? ""
                    : "y"
              }
            >
              {m.status}
            </Badge>,
            m.status === "failed" && (
              <button
                type="button"
                className="btn s o"
                onClick={() => retry(m.id)}
              >
                Retry
              </button>
            ),
          ])}
        />
        <p className="mut" style={{ marginTop: 12, fontSize: 13 }}>
          A provider acceptance response is not proof of delivery, so status is
          tracked separately.
        </p>
      </div>
    </>
  );
}

/* ---------- Billing ---------- */
// TODO: GET the subscription and payments of the selected business
const SAMPLE_SUBSCRIPTION = { status: "active", periodEnd: "04 Jan" };
const SAMPLE_PAYMENTS = [{ id: "ord_sbx_1a90", amount: 9.99, status: "paid" }];

export function Billing() {
  const plan = usePlan();

  const choosePlan = (target) => {
    // TODO: not premium: ask your API for a Polar checkout URL and redirect to it
    // TODO: premium: ask your API to cancel the subscription
    console.log("change plan", plan, "->", target);
  };

  const buttonLabel = (key) => {
    if (key === plan)
      return plan === "free" ? "Current plan" : "Cancel subscription";
    if (key === "enterprise") return "Contact sales";
    return key === "free" ? "Downgrade" : "Upgrade with Polar checkout";
  };

  return (
    <>
      <Top kicker="Polar sandbox" title="Billing">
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
                  : `Status: ${SAMPLE_SUBSCRIPTION.status} · period ends ${SAMPLE_SUBSCRIPTION.periodEnd}`
                : " "}
            </p>
            <ul className="fl">
              <li>{p.customers} customers</li>
              <li className={p.messaging ? "" : "no"}>
                WhatsApp / SMS messaging
              </li>
              <li className={p.analytics ? "" : "no"}>Advanced analytics</li>
              <li className={p.support ? "" : "no"}>Priority support</li>
            </ul>
            <button
              type="button"
              className={`btn ${key === plan ? "o" : ""}`}
              disabled={key === "free" && plan === "free"}
              onClick={() => choosePlan(key)}
            >
              {buttonLabel(key)}
            </button>
          </div>
        ))}
      </div>
      <div className="cd">
        <h3>Payment history</h3>
        <Table
          head={["Order", "Amount", "Status"]}
          rows={SAMPLE_PAYMENTS.map((p) => [
            p.id,
            p.id,
            "$" + p.amount,
            <Badge>{p.status}</Badge>,
          ])}
        />
      </div>
    </>
  );
}
