import { useState } from "react";
import { useOutletContext } from "react-router";
import { Badge, Table, Top } from "../business/BusinessPages";
import { NoBusiness } from "./UserShared";

export default function UserRedeems() {
  const { userData, current } = useOutletContext();
  const [search, setSearch] = useState("");

  const redeems = userData.customerRedeems || [];

  const filteredRedeems = redeems.filter(
    (redeem) => redeem.business.toString() === current.business._id.toString(),
  );

  if (!current)
    return (
      <>
        <Top kicker="Loyalty member" title="Redeems" />
        <NoBusiness />
      </>
    );

  // TODO: move the search to your API if the history gets long
  const shown = filteredRedeems.filter((r) =>
    r.referenceNumber.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <>
      <Top kicker={current.business.businessName} title="Redeem history" />
      <div className="cd">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by ref number"
          aria-label="Search by ref number"
        />
        <Table
          head={["When", "Ref", "Reward", "Points", "Status"]}
          empty="No redeems found"
          rows={shown.map((r) => [
            r._id,
            new Date(r.createdAt).toLocaleString("en-LK", {
              timeZone: "Asia/Colombo",
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            }),
            r.referenceNumber,
            r.rewardName,
            r.rewardPrice,
            <Badge
              tone={
                r.status === "completed"
                  ? "g"
                  : r.status === "pending"
                    ? "y"
                    : "r"
              }
            >
              {r.status.toUpperCase()}
            </Badge>,
          ])}
        />
      </div>
    </>
  );
}
