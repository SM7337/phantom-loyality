import { useOutletContext } from "react-router";
import { Top, Table } from "./BusinessPages";

/* ---------- Purchases (history only) ---------- */

export default function Purchases() {
  const { userData, current } = useOutletContext();

  const purchases =
    userData?.businessPurchases.filter(
      (purchase) => purchase.employer._id === current._id,
    ) || [];

  console.log(purchases);
  return (
    <>
      <Top kicker="Business" title="Purchase history" />
      <div className="cd">
        <Table
          head={[
            "When",
            "Cashier",
            "Customer",
            "Amount",
            "Points Given",
            "Details",
          ]}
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
            <>
              {p.cashier?.name}
              <small style={{ display: "block" }}>@{p.cashier?.username}</small>
            </>,
            <>
              {p.customer?.name}
              <small style={{ display: "block" }}>
                @{p.customer?.username}
              </small>
            </>,
            p.amount,
            p.pointsGiven,
            p.details,
          ])}
        />
      </div>
    </>
  );
}
