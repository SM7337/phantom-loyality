import { useOutletContext } from "react-router";
import { Table, Top } from "../business/BusinessPages";
import { NoBusiness } from "./UserShared";

export default function UserPurchases() {
  const { current, userData } = useOutletContext();

  const purchases =
    userData?.userPurchases.filter(
      (purchase) => purchase.employer._id === current?.business._id,
    ) || [];

  if (!current)
    return (
      <>
        <Top title="Purchases" />
        <NoBusiness />
      </>
    );

  return (
    <>
      <Top kicker={current.business.businessName} title="Purchase history" />
      <div className="cd">
        <Table
          head={["When", "Cashier", "Amount", "Points Earned", "Details"]}
          empty="No purchases yet"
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
            p.cashier.name,
            p.amount,
            p.pointsGiven,
            p.details || "–",
          ])}
        />
      </div>
    </>
  );
}
