import { useState } from "react";
import { useOutletContext } from "react-router";
import { Table, Top, rs } from "../business/BusinessPages";
import { NoEmployer } from "./CashierShared";
import { useNotifications } from "../../context/useNotifications";

const BLANK = { username: "", price: "", details: "" };

export default function CashierPurchases() {
  const { notify } = useNotifications();
  const { userData, current, recordPurchase } = useOutletContext();
  const [form, setForm] = useState(BLANK);
  const [message, setMessage] = useState("");

  if (!current)
    return (
      <>
        <Top kicker="Cashier workspace" title="Purchases" />
        <NoEmployer />
      </>
    );

  const purchases =
    userData?.cashierPurchases.filter(
      (purchase) => purchase.employer._id === current._id,
    ) || [];

  console.log(userData);

  const save = async (e) => {
    e.preventDefault();

    const cun = form.username.trim();
    const amount = Number(form.price);
    const details = form.details.trim();
    const eid = current._id;

    const result = await recordPurchase({ cun, amount, details, eid });
    notify(result.message);

    if (result.success === true) {
      setMessage("");
      setForm(BLANK);
    } else {
      setMessage(result.message);
    }
  };

  return (
    <>
      <Top kicker={current.businessName} title="Purchases" />
      <div className="g g2">
        <div className="cd">
          <h3>Your purchases</h3>
          <Table
            head={["When", "Customer", "Amount", "Points Given", "Details"]}
            empty="No purchases yet"
            rows={purchases.map((p) => [
              p._id,
              new Date(p.createdAt).toLocaleString("en-LK", {
                timeZone: "Asia/Colombo",
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              }),
              p.customer.name,
              rs(p.amount),
              p.pointsGiven,
              p.details,
            ])}
          />
        </div>
        <form className="cd" onSubmit={save}>
          <h3>New purchase</h3>
          <label htmlFor="pu">Customer username</label>
          <input
            id="pu"
            required
            minLength={2}
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <label htmlFor="pp">Price (Rs.)</label>
          <input
            id="pp"
            required
            type="number"
            min="1"
            step="0.01"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <label htmlFor="pd">Details</label>
          <input
            id="pd"
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
            placeholder="Optional"
          />
          {message && (
            <p role="alert" className="mut" style={{ marginBottom: 12 }}>
              {message}
            </p>
          )}
          <button className="btn">Add purchase</button>
        </form>
      </div>
    </>
  );
}
