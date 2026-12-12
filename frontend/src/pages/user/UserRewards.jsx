import { useState } from "react";
import { useOutletContext } from "react-router";
import { Badge, Table, Top } from "../business/BusinessPages";
import { NoBusiness } from "./UserShared";

// TODO: GET the rewards of the selected business (current._id)
const SAMPLE_REWARDS = [
  { id: 1, name: "Free coffee", points: 100 },
  { id: 2, name: "Rs. 250 discount", points: 250 },
  { id: 3, name: "Free lunch", points: 500 },
];

export default function UserRewards() {
  const { current, adjustPoints } = useOutletContext();
  const [confirming, setConfirming] = useState(null); // reward id waiting for confirmation
  const [notice, setNotice] = useState("");

  if (!current) return (<><Top kicker="Loyalty member" title="Rewards" /><NoBusiness /></>);

  const claim = (reward) => {
    // TODO: POST the claim for reward.id at current._id to your API, then use the reference number it returns.
    // The lines below only update the screen (fake reference, local points).
    const ref = "RDM-" + Math.floor(10000 + Math.random() * 90000);
    adjustPoints(current._id, -reward.points);
    setNotice(`Claimed “${reward.name}”. Your reference number is ${ref}.`);
    setConfirming(null);
  };

  return (
    <>
      <Top kicker={current.businessName} title="Rewards"><Badge>{current.points.toLocaleString("en-US")} points</Badge></Top>

      {notice && (
        <div className="cd" role="status" style={{ marginBottom: 16, borderColor: "var(--lime)" }}>
          <p>{notice}</p>
        </div>
      )}

      <div className="cd">
        <Table head={["Reward", "Points", ""]} empty="No rewards available"
          rows={SAMPLE_REWARDS.map((r) => {
            const missing = r.points - current.points;
            return [r.id, <b>{r.name}</b>, r.points,
              confirming === r.id ? (
                <span className="row" style={{ flexWrap: "nowrap" }}>
                  <button type="button" className="btn s" onClick={() => claim(r)}>Confirm claim</button>
                  <button type="button" className="btn s o" onClick={() => setConfirming(null)}>Cancel</button>
                </span>
              ) : missing > 0 ? (
                <small>{missing} more points needed</small>
              ) : (
                <button type="button" className="btn s" onClick={() => { setNotice(""); setConfirming(r.id); }}>Claim</button>
              )];
          })} />
      </div>
    </>
  );
}
