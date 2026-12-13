import { useState } from "react";
import { useOutletContext } from "react-router";
import { Badge, Table, Top } from "../business/BusinessPages";
import { NoBusiness } from "./UserShared";
import { useAuth } from "../../context/useAuth";
import { useNotifications } from "../../context/useNotifications";

export default function UserRewards() {
  const { notify } = useNotifications();
  const { claimReward } = useAuth();
  const { userData, current, refreshUserData } = useOutletContext();

  const [confirming, setConfirming] = useState(null);
  const [notice, setNotice] = useState("");
  const [claiming, setClaiming] = useState(false);

  if (!current)
    return (
      <>
        <Top kicker="Loyalty member" title="Rewards" />
        <NoBusiness />
      </>
    );

  const rewards = userData.membershipRewards || [];

  const shownRewards = rewards.filter(
    (reward) => reward.business === current.business._id,
  );

  const claim = async (rid) => {
    try {
      setClaiming(true);

      const result = await claimReward(rid);
      notify(result.message);

      setNotice(result.message);
      setConfirming(null);

      // Refresh data in the background
      await refreshUserData();
    } catch (error) {
      console.error("Failed to claim reward:", error);
      setNotice(error.message);
    } finally {
      setClaiming(false);
    }
  };

  return (
    <>
      <Top kicker={current.business.businessName} title="Rewards">
        <Badge>{current.points.toLocaleString("en-US")} points</Badge>
      </Top>

      {notice && (
        <div
          className="cd"
          role="status"
          style={{ marginBottom: 16, borderColor: "var(--lime)" }}
        >
          <p>{notice}</p>
        </div>
      )}

      <div className="cd">
        <Table
          head={["Reward", "Points", ""]}
          empty="No rewards available"
          rows={shownRewards.map((r) => {
            const missing = r.price - current.points;

            return [
              r._id,
              <b key={r._id}>{r.name}</b>,
              r.price,
              confirming === r._id ? (
                <span className="row" style={{ flexWrap: "nowrap" }}>
                  <button
                    type="button"
                    className="btn s"
                    disabled={claiming}
                    onClick={() => claim(r._id)}
                  >
                    {claiming ? "Claiming..." : "Confirm claim"}
                  </button>

                  <button
                    type="button"
                    className="btn s o"
                    disabled={claiming}
                    onClick={() => setConfirming(null)}
                  >
                    Cancel
                  </button>
                </span>
              ) : missing > 0 ? (
                <small>{missing} more points needed</small>
              ) : (
                <button
                  type="button"
                  className="btn s"
                  onClick={() => {
                    setNotice("");
                    setConfirming(r._id);
                  }}
                >
                  Claim
                </button>
              ),
            ];
          })}
        />
      </div>
    </>
  );
}
