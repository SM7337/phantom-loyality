import { useState } from "react";
import { useOutletContext } from "react-router";
import { Badge, Table, Top } from "../business/BusinessPages";
import { NoEmployer } from "./CashierShared";
import { useAuth } from "../../context/useAuth";
import { useNotifications } from "../../context/useNotifications";

export default function CashierRedeems() {
  const { notify } = useNotifications();
  const { acceptOrRejectRedeem } = useAuth();
  const { userData, current, refreshUserData } = useOutletContext();
  const [search, setSearch] = useState("");

  if (!current)
    return (
      <>
        <Top kicker="Cashier workspace" title="Redeems" />
        <NoEmployer />
      </>
    );

  const redeems = userData?.cashierRedeems || [];

  const filteredRedeems = redeems.filter(
    (redeem) => redeem.business.toString() === current._id.toString(),
  );

  // TODO: move the search to your API if the history gets long
  const shown = filteredRedeems.filter((r) =>
    r.referenceNumber.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const accept = async (id) => {
    const result = await acceptOrRejectRedeem({ rid: id, command: "accept" });
    notify(result.message);
    await refreshUserData();
  };

  const reject = async (id) => {
    const result = await acceptOrRejectRedeem({ rid: id, command: "reject" });
    notify(result.message);
    await refreshUserData();
  };

  return (
    <>
      <Top kicker={current.businessName} title="Redeem history" />
      <div className="cd">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by ref number"
          aria-label="Search by ref number"
        />
        <Table
          head={["When", "Ref", "Customer", "Reward", "Points", "Status", ""]}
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
            <>
              {r.customer?.name}
              {r.customer?.username && (
                <small style={{ display: "block" }}>
                  @{r.customer.username}
                </small>
              )}
            </>,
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
            // accept / reject only make sense while the redeem is waiting
            r.status === "pending" && (
              <span className="row" style={{ flexWrap: "nowrap" }}>
                <button
                  type="button"
                  className="btn s ok"
                  onClick={() => accept(r._id)}
                >
                  Accept
                </button>
                <button
                  type="button"
                  className="btn s no"
                  onClick={() => reject(r._id)}
                >
                  Reject
                </button>
              </span>
            ),
          ])}
        />
      </div>
    </>
  );
}
