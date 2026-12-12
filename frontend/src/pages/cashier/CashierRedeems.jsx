import { useState } from "react";
import { useOutletContext } from "react-router";
import { Badge, Table, Top } from "../business/BusinessPages";
import { NoEmployer } from "./CashierShared";

// TODO: GET the redeem history of the selected business (current._id)
const SAMPLE_REDEEMS = [
  { id: 1, when: "11 Dec 10:30", ref: "RDM-48213", customer: "nimali", reward: "Free coffee", points: 100, status: "completed" },
  { id: 2, when: "10 Dec 17:10", ref: "RDM-48177", customer: "kasun", reward: "Rs. 250 discount", points: 250, status: "completed" },
  { id: 3, when: "09 Dec 12:50", ref: "RDM-48102", customer: "ayesha", reward: "Free lunch", points: 500, status: "cancelled" },
];

export default function CashierRedeems() {
  const { current } = useOutletContext();
  const [search, setSearch] = useState("");

  if (!current) return (<><Top kicker="Cashier workspace" title="Redeems" /><NoEmployer /></>);

  // TODO: move the search to your API if the history gets long
  const shown = SAMPLE_REDEEMS.filter((r) => r.ref.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <>
      <Top kicker={current.businessName} title="Redeem history" />
      <div className="cd">
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by ref number" aria-label="Search by ref number" />
        <Table head={["When", "Ref", "Customer", "Reward", "Points", "Status"]} empty="No redeems found"
          rows={shown.map((r) => [r.id, r.when, r.ref, r.customer, r.reward, r.points,
            <Badge tone={r.status === "completed" ? "" : "r"}>{r.status}</Badge>])} />
      </div>
    </>
  );
}
