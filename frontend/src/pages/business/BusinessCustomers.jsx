import { useState } from "react";
import { useOutletContext } from "react-router";
import { Top, Badge, Table } from "./BusinessPages";

/* ---------- Customers ---------- */
export default function BusinessCustomers() {
  const { userData, current } = useOutletContext();

  const [search, setSearch] = useState("");

  const memberships = userData?.businessMembers || [];

  const shown = memberships
    .filter((c) => String(c.business?._id) === String(current?._id))
    .filter((c) =>
      (c.customer.name + c.customer.phone)
        .toLowerCase()
        .includes(search.toLowerCase()),
    );

  console.log(userData);

  const optOut = (id) => {
    // TODO: await fetch(`/api/customers/${id}/opt-out`, { method: "POST", credentials: "include" })
    console.log("opt out", id);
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
            <button
              type="button"
              className="btn s o"
              onClick={() => optOut(c._id)}
            >
              Opt out
            </button>,
          ])}
        />
      </div>
    </>
  );
}
