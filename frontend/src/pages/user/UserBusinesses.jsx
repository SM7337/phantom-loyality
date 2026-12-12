import { useOutletContext } from "react-router";
import { Badge, Top } from "../business/BusinessPages";

// Businesses this user is registered at as a loyalty customer. Clicking one selects it for the other pages.
export default function UserBusinesses() {
  const { memberships, current, select } = useOutletContext();

  return (
    <>
      <Top kicker="Loyalty member" title="Your memberships" />

      <div className="cd">
        {/* TODO: show loading and error states once memberships come from your API */}
        {!memberships.length && (
          <p className="mut">You are not registered at any business yet.</p>
        )}

        {memberships.map((b) => {
          console.log(b.business._id);
          const selected = current?.business._id === b.business._id;
          return (
            <div
              className={`item ${selected ? "sel" : ""}`}
              key={b.business._id}
            >
              <button
                type="button"
                className="go"
                aria-pressed={selected}
                onClick={() => select(b.business._id)}
              >
                <span>
                  <b>{b.business.businessName}</b>
                  <small>
                    {/* {b.points.toLocaleString("en-US")} points · {rs(b.spent)}{" "} */}
                    Spent · Member since{" "}
                    {new Date(b.createdAt).toLocaleString("en-LK", {
                      timeZone: "Asia/Colombo",
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })}
                  </small>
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
