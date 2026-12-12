import { useState } from "react";
import { Link, useOutletContext } from "react-router";
import { Plus } from "lucide-react";
import { Table, Top } from "./BusinessPages";

// TODO: GET the cashiers of the selected business (current._id)
const SAMPLE_CASHIERS = [
  { id: 1, username: "dinesh", since: "02 Nov 2026" },
  { id: 2, username: "tharushi", since: "18 Nov 2026" },
  { id: 3, username: "ishara", since: "05 Dec 2026" },
];

export default function BusinessCashiers() {
  const { current } = useOutletContext();
  const [cashiers, setCashiers] = useState(SAMPLE_CASHIERS);
  const [username, setUsername] = useState("");
  const [firing, setFiring] = useState(null); // id waiting for confirmation
  const [message, setMessage] = useState("");

  if (!current) {
    return (
      <>
        <Top kicker="Business" title="Cashiers" />
        <div className="cd">
          <h3>No business selected</h3>
          <p className="mut" style={{ marginBottom: 14 }}>Select or add a business first.</p>
          <Link to="/business/businesses" className="btn">Go to businesses</Link>
        </div>
      </>
    );
  }

  const add = (e) => {
    e.preventDefault();
    const name = username.trim();
    if (name.length < 2) return;
    if (cashiers.some((c) => c.username.toLowerCase() === name.toLowerCase())) {
      setMessage(`${name} is already a cashier here.`);
      return;
    }
    // TODO: POST { username: name } for current._id to your API (handle "user not found"), then use the cashier it returns.
    // The lines below only update the screen.
    setCashiers((list) => [...list, { id: Date.now(), username: name, since: "Today" }]);
    setUsername("");
    setMessage("");
  };

  const fire = (id) => {
    // TODO: DELETE this cashier from current._id on your API
    setCashiers((list) => list.filter((c) => c.id !== id));
    setFiring(null);
  };

  return (
    <>
      <Top kicker={current.businessName} title="Cashiers" />
      <div className="g g2">
        <div className="cd">
          <h3>Your cashiers</h3>
          <Table head={["Username", "Cashier since", ""]} empty="No cashiers yet"
            rows={cashiers.map((c) => [c.id, <b>{c.username}</b>, c.since,
              firing === c.id ? (
                <span className="row" style={{ flexWrap: "nowrap" }}>
                  <button type="button" className="btn s" onClick={() => fire(c.id)}>Confirm fire</button>
                  <button type="button" className="btn s o" onClick={() => setFiring(null)}>Cancel</button>
                </span>
              ) : (
                <button type="button" className="btn s o" onClick={() => setFiring(c.id)}>Fire</button>
              )])} />
        </div>

        <form className="cd" onSubmit={add}>
          <h3>Add a cashier</h3>
          <label htmlFor="cu">Username</label>
          <input id="cu" required minLength={2} value={username} onChange={(e) => { setUsername(e.target.value); setMessage(""); }} placeholder="Their account username" />
          {message && <p role="alert" className="mut" style={{ marginBottom: 12 }}>{message}</p>}
          <button className="btn"><Plus /> Add cashier</button>
        </form>
      </div>
    </>
  );
}
