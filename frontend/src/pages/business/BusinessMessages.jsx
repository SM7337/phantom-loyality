import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import { useAuth } from "../../context/useAuth";
import { Top, Table, Badge } from "./BusinessPages";
import { useNotifications } from "../../context/useNotifications";

const MAX_LENGTH = 300;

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

/* ---------- Messages ---------- */
export default function Messages() {
  const navigate = useNavigate();
  const { sendCustomSms } = useAuth();
  const { notify } = useNotifications();
  const { userData, current, refreshUserData } = useOutletContext();

  const [customerId, setCustomerId] = useState("");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  // The plan belongs to the account owner (the logged-in user)
  const planKey = userData?.thisUser?.plan;
  const plan = planKey in PLANS ? planKey : "free";
  const free = !PLANS[plan].messaging;

  const messages = (userData?.businessMessages || [])
    .filter((m) => String(m.business?._id) === String(current?._id))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // newest first

  // Customers of the selected business
  const customers = (userData?.businessMembers || [])
    .filter((m) => String(m.business?._id) === String(current?._id))
    .sort((a, b) =>
      (a.customer?.name ?? "").localeCompare(b.customer?.name ?? ""),
    );

  const send = async (e) => {
    e.preventDefault();
    if (!customerId || text.trim().length < 2) return;

    setSending(true);
    try {
      await sendCustomSms({
        bid: current?._id,
        cid: customerId,
        content: text.trim(),
      });

      notify("Message sent"); // TODO: only after the API call succeeds
      setText("");
      setCustomerId("");

      refreshUserData();
    } catch (error) {
      notify(error.message || "Could not send the message");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <Top kicker="SMS notifications" title="Messages">
        <Badge tone={free ? "y" : ""}>{free ? "Locked" : "Active"}</Badge>
      </Top>

      {free ? (
        <div className="cd" style={{ borderColor: "var(--lime)" }}>
          <h3>Messaging needs Premium or Enterprise</h3>
          <p className="mut" style={{ marginBottom: 14 }}>
            Messages are skipped on the Free plan. Purchases and redemptions
            still work.
          </p>
          <button
            type="button"
            className="btn"
            onClick={() => navigate("/dashboard/business/billing")}
          >
            View plans
          </button>
        </div>
      ) : (
        <>
          <form className="cd" style={{ marginBottom: 16 }} onSubmit={send}>
            <h3>Quick send</h3>
            {!customers.length ? (
              <p className="mut">
                No customers yet. Customers appear here after their first
                purchase.
              </p>
            ) : (
              <>
                <label htmlFor="qs-customer">Customer</label>
                <select
                  id="qs-customer"
                  required
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                >
                  <option value="">Select a customer</option>
                  {customers.map((m) => (
                    <option key={m.customer._id} value={m.customer._id}>
                      {m.customer.name} (@{m.customer.username})
                      {m.customer.phone ? ` · ${m.customer.phone}` : ""}
                    </option>
                  ))}
                </select>

                <label htmlFor="qs-text">Message</label>
                <textarea
                  id="qs-text"
                  required
                  minLength={2}
                  maxLength={MAX_LENGTH}
                  rows={3}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Write your message"
                />

                <div className="row">
                  <button
                    className="btn"
                    disabled={sending || !customerId || text.trim().length < 2}
                  >
                    {sending ? "Sending..." : "Send message"}
                  </button>
                  <small style={{ marginLeft: "auto" }}>
                    {text.length}/{MAX_LENGTH}
                  </small>
                </div>
              </>
            )}
          </form>

          <div className="cd">
            <Table
              head={["When", "Customer", "Event", "Message"]}
              empty="No messages yet"
              rows={messages.map((m) => [
                m._id,
                new Date(m.createdAt).toLocaleString("en-LK", {
                  timeZone: "Asia/Colombo",
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                }),
                <>
                  {m.customer?.name}
                  {m.customer?.username && (
                    <small style={{ display: "block" }}>
                      @{m.customer.username}
                    </small>
                  )}
                </>,
                <Badge>{m.type}</Badge>,
                // the page's tables never wrap, so let long messages wrap inside their own cell
                <span
                  style={{
                    display: "block",
                    whiteSpace: "normal",
                    minWidth: 280,
                  }}
                >
                  {m.content}
                </span>,
              ])}
            />
          </div>
        </>
      )}
    </>
  );
}
