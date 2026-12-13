import { useState } from "react";
import { Link, useOutletContext } from "react-router";
import { Plus } from "lucide-react";
import { Table, Top } from "./BusinessPages";
import { useNotifications } from "../../context/useNotifications";

export default function BusinessCashiers() {
  const { notify } = useNotifications();
  const { current, userData, addCashier, fireCashier } = useOutletContext();
  const [username, setUsername] = useState("");
  const [firing, setFiring] = useState(null); // id waiting for confirmation
  const [message, setMessage] = useState("");

  if (!current) {
    return (
      <>
        <Top kicker="Business" title="Cashiers" />
        <div className="cd">
          <h3>No business selected</h3>
          <p className="mut" style={{ marginBottom: 14 }}>
            Select or add a business first.
          </p>
          <Link to="dashboard/cashier/employers" className="btn">
            Go to businesses
          </Link>
        </div>
      </>
    );
  }

  const cashiers =
    userData?.cashiers?.filter(
      (cashier) => cashier.employer._id === current._id,
    ) || [];

  const add = async (e) => {
    e.preventDefault();
    const name = username.trim();
    if (name.length < 2) return;
    if (
      cashiers.some((c) => c.user.username.toLowerCase() === name.toLowerCase())
    ) {
      setMessage(`${name} is already a cashier here.`);
      return;
    }
    const result = await addCashier(name);
    notify(result.message);
    if (result.success === false) {
      setMessage(result.message);
    } else {
      setUsername("");
      setMessage("");
    }
  };

  const fire = async (id) => {
    const result = await fireCashier(id);
    notify(result.message);
    setFiring(null);
  };

  return (
    <>
      <Top kicker={current.businessName} title="Cashiers" />
      <div className="g g2">
        <div className="cd">
          <h3>Your cashiers</h3>
          <Table
            head={["Username", "Full Name", "Cashier since", ""]}
            empty="No cashiers yet"
            rows={cashiers.map((c) => [
              c._id,
              <b>{c.user.username}</b>,
              <b>{c.user.name}</b>,
              new Date(c.createdAt).toLocaleString("en-LK", {
                timeZone: "Asia/Colombo",
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              }),
              firing === c._id ? (
                <span className="row" style={{ flexWrap: "nowrap" }}>
                  <button
                    type="button"
                    className="btn s"
                    onClick={() => fire(c._id)}
                  >
                    Confirm fire
                  </button>
                  <button
                    type="button"
                    className="btn s o"
                    onClick={() => setFiring(null)}
                  >
                    Cancel
                  </button>
                </span>
              ) : (
                <button
                  type="button"
                  className="btn s o"
                  onClick={() => setFiring(c._id)}
                >
                  Fire
                </button>
              ),
            ])}
          />
        </div>

        <form className="cd" onSubmit={add}>
          <h3>Add a cashier</h3>
          <label htmlFor="cu">Username</label>
          <input
            id="cu"
            required
            minLength={2}
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setMessage("");
            }}
            placeholder="Their account username"
          />
          {message && (
            <p role="alert" className="mut" style={{ marginBottom: 12 }}>
              {message}
            </p>
          )}
          <button className="btn">
            <Plus /> Add cashier
          </button>
        </form>
      </div>
    </>
  );
}
