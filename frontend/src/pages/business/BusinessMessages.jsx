import { useNavigate } from "react-router";
import { Top, Table, Badge } from "./BusinessPages";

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

export default function Messages() {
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
            onClick={() => navigate("/dashboard/business/billing")}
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
