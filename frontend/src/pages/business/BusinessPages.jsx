// UI only. Everything named SAMPLE_ is fake data: replace it with your API calls.
// Follow the pattern in BusinessList.jsx (useState + useEffect + fetch).
import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import { useAuth } from "../../context/useAuth";

/* ---------- shared pieces (also used by Overview, Dashboard and BusinessList) ---------- */
// eslint-disable-next-line react-refresh/only-export-components
export const rs = (n) => n.toLocaleString("en-LK") + " LKR";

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

/* ---------- Point rules ---------- */
export function Rules() {
  const { updatePph } = useAuth();
  const { current, refreshUserData } = useOutletContext();

  const [pph, setPph] = useState(current.pph);
  const valid = Number(pph) > 0;

  const save = (e) => {
    e.preventDefault();
    updatePph(current._id, pph);
    refreshUserData();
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
  const free = "free";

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
