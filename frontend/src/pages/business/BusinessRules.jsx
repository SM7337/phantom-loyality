import { useState } from "react";
import { useOutletContext } from "react-router";
import { Top } from "./BusinessPages";
import { useAuth } from "../../context/useAuth";
import { useNotifications } from "../../context/useNotifications";

/* ---------- Point rules ---------- */
export default function Rules() {
  const { notify } = useNotifications();
  const { updatePph } = useAuth();
  const { current, refreshUserData } = useOutletContext();

  const [pph, setPph] = useState(current.pph);
  const valid = Number(pph) > 0;

  const save = async (e) => {
    e.preventDefault();
    const result = await updatePph(current._id, pph);
    notify(result.message);
    await refreshUserData();
  };

  return (
    <>
      <Top kicker="Business settings" title="Point rules" />
      <form className="cd" style={{ maxWidth: 580 }} onSubmit={save}>
        <h3>Earn rule</h3>
        <div className="row">
          <div>
            <label htmlFor="pph">Points per 100 LKR</label>
            <input
              id="pph"
              type="number"
              min="1"
              step="1"
              required
              value={pph}
              onChange={(e) => setPph(e.target.value)}
            />
          </div>
        </div>
        <div className="calc">
          <span>A 7000 LKR purchase earns</span>
          <b>{valid ? (7000 / 100) * pph + " PTS" : "Invalid"}</b>
        </div>
        <button className="btn" onClick={save}>
          Save rule
        </button>
      </form>
    </>
  );
}
