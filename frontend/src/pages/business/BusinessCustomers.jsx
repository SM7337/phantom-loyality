import { useState } from "react";
import { useOutletContext } from "react-router";
import { Top, Badge, Table } from "./BusinessPages";
import { useAuth } from "../../context/useAuth";
import { useNotifications } from "../../context/useNotifications";

/* ---------- Customers ---------- */
export default function BusinessCustomers() {
  const { userData, current, refreshUserData } = useOutletContext();
  const { optOutCustomer } = useAuth();
  const { notify } = useNotifications();
  const [search, setSearch] = useState("");
  const [confirming, setConfirming] = useState(null); // membership id waiting for confirmation

  const memberships = userData?.businessMembers || [];

  const shown = memberships
    .filter((c) => String(c.business?._id) === String(current?._id))
    .filter((c) =>
      (c.customer.name + c.customer.phone)
        .toLowerCase()
        .includes(search.toLowerCase()),
    );

  console.log(userData);

  const optOut = async (id) => {
    try {
      const result = await optOutCustomer({
        uid: id,
        bid: current._id,
      });

      notify(result.message);

      await refreshUserData();

      setConfirming(null);
      return result;
    } catch (error) {
      console.error("Failed to opt out customer:", error);
      throw error;
    }
  };

  return (
    <>
      <Top kicker="Loyalty accounts" title="Customers">
        <Badge>{memberships.length}</Badge>
      </Top>
      <div className="cd">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or phone"
          aria-label="Search customers"
        />
        <Table
          head={["Username", "Name", "Phone", "Points", ""]}
          empty="No customers found"
          rows={shown.map((c) => [
            c._id,
            c.customer.username,
            c.customer.name,
            c.customer.phone,
            c.points,
            confirming === c._id ? (
              <span className="row" style={{ flexWrap: "nowrap" }}>
                <button
                  type="button"
                  className="btn s no"
                  onClick={() => optOut(c.customer._id)}
                >
                  Confirm opt out
                </button>
                <button
                  type="button"
                  className="btn s o"
                  onClick={() => setConfirming(null)}
                >
                  Cancel
                </button>
              </span>
            ) : (
              <button
                type="button"
                className="btn s o"
                onClick={() => setConfirming(c._id)}
              >
                Opt out
              </button>
            ),
          ])}
        />
      </div>
    </>
  );
}
