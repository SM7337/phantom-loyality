// UI only. Everything named SAMPLE_ is fake data: replace it with your API calls.
// Follow the pattern in BusinessList.jsx (useState + useEffect + fetch).
import { useOutletContext } from "react-router";

/* ---------- shared pieces (also used by Overview, Dashboard and BusinessList) ---------- */
// eslint-disable-next-line react-refresh/only-export-components
export const rs = (n) => n.toLocaleString("en-LK") + " LKR";

export const Top = ({ kicker, title, children }) => (
  <div className="top">
    <div>
      <small>{kicker}</small>
      <h1>{title}</h1>
    </div>
    <div>{children}</div>
  </div>
);

export const Badge = ({ tone = "", children }) => (
  <span className={`bd ${tone}`}>{children}</span>
);

export const Table = ({ head, rows, empty = "No records yet" }) => (
  <div className="tw">
    <table>
      <thead>
        <tr>
          {head.map((h, i) => (
            <th key={i}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length ? (
          rows.map(([id, ...cells]) => (
            <tr key={id}>
              {cells.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={head.length} className="mut">
              {empty}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

// Toggle for the Overview page: this business only, or all businesses.
// Use it as <Top ...><ScopeToggle /></Top>, then filter your Overview data with `scopeIds` from the outlet context.
export const ScopeToggle = () => {
  const { scope, setScope } = useOutletContext();
  return (
    <div className="seg" role="group" aria-label="Overview scope">
      <button
        type="button"
        className={scope === "current" ? "on" : ""}
        aria-pressed={scope === "current"}
        onClick={() => setScope("current")}
      >
        This business
      </button>
      <button
        type="button"
        className={scope === "all" ? "on" : ""}
        aria-pressed={scope === "all"}
        onClick={() => setScope("all")}
      >
        All businesses
      </button>
    </div>
  );
};
