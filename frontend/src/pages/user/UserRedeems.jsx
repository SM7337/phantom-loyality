import { useState } from "react";
import { useOutletContext } from "react-router";
import { Badge, Table, Top } from "../business/BusinessPages";
import { NoBusiness } from "./UserShared";

// TODO: GET this user's redeem history at the selected business (current._id)
const SAMPLE_REDEEMS = [
  { id: 1, when: "11 Dec 10:30", ref: "RDM-48213", reward: "Free coffee", points: 100, status: "completed" },
  { id: 2, when: "10 Dec 17:10", ref: "RDM-48177", reward: "Rs. 250 discount", points: 250, status: "completed" },
  { id: 3, when: "09 Dec 12:50", ref: "RDM-48102", reward: "Free lunch", points: 500, status: "cancelled" },
];

export default function UserRedeems() {
  const { current } = useOutletContext();
  const [search, setSearch] = useState("");

  if (!current) return (<><Top kicker="Loyalty member" title="Redeems" /><NoBusiness /></>);

  // TODO: move the search to your API if the history gets long
  const shown = SAMPLE_REDEEMS.filter((r) => r.ref.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <>
      <Top kicker={current.businessName} title="Redeem history" />
      <div className="cd">
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by ref number" aria-label="Search by ref number" />
        <Table head={["When", "Ref", "Reward", "Points", "Status"]} empty="No redeems found"
          rows={shown.map((r) => [r.id, r.when, r.ref, r.reward, r.points,
            <Badge tone={r.status === "completed" ? "" : "r"}>{r.status}</Badge>])} />
      </div>
    </>
  );
}
