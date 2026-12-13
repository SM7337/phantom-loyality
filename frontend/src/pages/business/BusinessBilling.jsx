import { Top, Badge, Table } from "./BusinessPages";

/* ---------- Billing ---------- */
// TODO: GET the subscription and payments of the selected business
const SAMPLE_SUBSCRIPTION = { status: "active", periodEnd: "04 Jan" };
const SAMPLE_PAYMENTS = [{ id: "ord_sbx_1a90", amount: 9.99, status: "paid" }];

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

export default function Billing() {
  const plan = "free";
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
