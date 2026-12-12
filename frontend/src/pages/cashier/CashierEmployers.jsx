import { useOutletContext } from "react-router";
import { Badge, Top } from "../business/BusinessPages";

// Businesses this cashier is enrolled in. Clicking one selects it for the other pages.
export default function CashierEmployers() {
  const { userData, current, select } = useOutletContext();

  return (
    <>
      <Top kicker="Cashier workspace" title="Your employers" />

      <div className="cd">
        {/* TODO: show loading and error states once employers come from your API */}
        {!userData.employers.length && (
          <p className="mut">You are not enrolled in any business yet.</p>
        )}

        {userData.employers.map((b) => {
          const selected = current?._id === b._id;
          return (
            <div className={`item ${selected ? "sel" : ""}`} key={b._id}>
              <button
                type="button"
                className="go"
                aria-pressed={selected}
                onClick={() => select(b._id)}
              >
                <span>
                  <b>{b.name}</b>
                  <small>Contact here</small>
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
