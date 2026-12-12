import { useOutletContext } from "react-router";
import { Table, Top, rs } from "../business/BusinessPages";
import { NoBusiness } from "./UserShared";

// TODO: GET this user's purchases at the selected business (current._id)
const SAMPLE_PURCHASES = [
  { id: 1, when: "11 Dec 10:24", cashier: "dinesh", amount: 5000, details: "2 coffees, 1 cake" },
  { id: 2, when: "10 Dec 17:05", cashier: "tharushi", amount: 3250, details: "Lunch combo" },
  { id: 3, when: "09 Dec 12:41", cashier: "dinesh", amount: 8100, details: "Family order" },
];

export default function UserPurchases() {
  const { current } = useOutletContext();

  if (!current) return (<><Top kicker="Loyalty member" title="Purchases" /><NoBusiness /></>);

  return (
    <>
      <Top kicker={current.businessName} title="Purchase history" />
      <div className="cd">
        <Table head={["When", "Cashier", "Amount", "Details"]} empty="No purchases yet"
          rows={SAMPLE_PURCHASES.map((p) => [p.id, p.when, p.cashier, rs(p.amount), p.details || "–"])} />
      </div>
    </>
  );
}
