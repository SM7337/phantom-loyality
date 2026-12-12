import { useOutletContext } from "react-router";
import { Badge, Top, rs } from "../business/BusinessPages";

// Businesses this user is registered at as a loyalty customer. Clicking one selects it for the other pages.
export default function UserBusinesses() {
  const { memberships, current, select } = useOutletContext();

  return (
    <>
      <Top kicker="Loyalty member" title="Your businesses" />

      <div className="cd">
        {/* TODO: show loading and error states once memberships come from your API */}
        {!memberships.length && <p className="mut">You are not registered at any business yet.</p>}

        {memberships.map((b) => {
          const selected = current?._id === b._id;
          return (
            <div className={`item ${selected ? "sel" : ""}`} key={b._id}>
              <button type="button" className="go" aria-pressed={selected} onClick={() => select(b._id)}>
                <span>
                  <b>{b.businessName}</b>
                  <small>{b.points.toLocaleString("en-US")} points · {rs(b.spent)} spent · member since {b.joined}</small>
                </span>
                {selected && <Badge>Selected</Badge>}
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
