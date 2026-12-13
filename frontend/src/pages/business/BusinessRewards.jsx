import { useState } from "react";
import { Top, Table } from "./BusinessPages";
import { useAuth } from "../../context/useAuth";
import { useOutletContext } from "react-router";
import { useNotifications } from "../../context/useNotifications";

const BLANK = { id: null, name: "", price: "" };

export default function Rewards() {
  const { notify } = useNotifications();
  const { createReward, editReward, deleteReward } = useAuth();
  const { userData, current, refreshUserData } = useOutletContext();
  const [form, setForm] = useState(BLANK);
  const [formType, setFormType] = useState(0);

  const rewards = userData?.businessRewards || [];

  const shownRewards = rewards.filter(
    (reward) => reward.business === current._id,
  );

  const updateFr = async () => {
    try {
      const result = await editReward({
        rid: form._id,
        name: form.name,
        price: form.price,
      });

      notify(result.message);

      await refreshUserData();

      return { success: true, message: result.message };
    } catch (error) {
      console.error("Failed to edit reward:", error);
      return { success: false, message: error.message };
    }
  };

  const update = async (e) => {
    e.preventDefault();

    const result = await updateFr();

    if (result.success === true) {
      setForm(BLANK);
    }
  };

  const addFr = async () => {
    try {
      const result = await createReward({
        bid: current._id,
        name: form.name,
        price: form.price,
      });

      notify(result.message);

      await refreshUserData();

      return { success: true, message: result.message };
    } catch (error) {
      console.error("Failed to edit reward:", error);
      return { success: false, message: error.message };
    }
  };

  const add = async (e) => {
    e.preventDefault();

    const result = addFr();

    if (result.success === true) {
      setForm(BLANK);
    }
  };

  const deleteFr = async (rid) => {
    try {
      const result = await deleteReward(rid);

      await refreshUserData();

      notify(result.message);

      return { success: true, message: result.message };
    } catch (error) {
      console.error("Failed to edit reward:", error);
      return { success: false, message: error.message };
    }
  };

  return (
    <>
      <Top kicker="Catalogue" title="Rewards" />
      <div className="g g2">
        <div className="cd">
          <Table
            head={["Reward", "Points", "", ""]}
            rows={shownRewards.map((r) => [
              r._id,
              r.name,
              r.price,
              <button
                type="button"
                className="btn s o"
                onClick={() => {
                  setFormType(1);
                  setForm(r);
                }}
              >
                Edit
              </button>,
              <button
                type="button"
                className="btn s o"
                onClick={() => deleteFr(r._id)}
              >
                Delete
              </button>,
            ])}
          />
        </div>

        <form className="cd" onSubmit={formType === 0 ? add : update}>
          <h3>{formType === 0 ? "New reward" : "Edit reward"}</h3>
          <label htmlFor="rn">Name</label>
          <input
            id="rn"
            required
            minLength={2}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <label htmlFor="rp">Points required</label>
          <input
            id="rp"
            required
            type="number"
            min="1"
            step="1"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <div className="row">
            <button className="btn">
              {formType === 0 ? "Create reward" : "Save changes"}
            </button>
            {formType === 1 && (
              <button
                type="button"
                className="btn o"
                onClick={() => {
                  setForm(BLANK);
                  setFormType(0);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </>
  );
}
