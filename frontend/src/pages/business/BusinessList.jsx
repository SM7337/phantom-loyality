import { useState } from "react";
import { useOutletContext } from "react-router";
import { Pencil, Plus } from "lucide-react";
import { Badge, Top } from "./BusinessPages";

export default function BusinessList() {
  const {
    userData,
    current,
    addBusiness,
    renameBusiness,
    isLoading,
    setSelectedBusinessId,
  } = useOutletContext();
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(null); // { id, name }

  const create = (e) => {
    e.preventDefault();
    if (name.trim().length < 2) return;
    addBusiness(name.trim());
    setName("");
  };

  const rename = (e) => {
    e.preventDefault();
    if (editing.name.trim().length < 2) return;
    renameBusiness(editing.id, editing.name.trim());
    setEditing(null);
  };

  const select = (id) => {
    setSelectedBusinessId(id);
  };

  return (
    <>
      <Top kicker="Business management" title="Your businesses" />

      <form className="cd" style={{ marginBottom: 16 }} onSubmit={create}>
        <h3>Add a business</h3>
        <div className="row">
          <div>
            <input
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Business name"
              aria-label="Business name"
            />
          </div>
          <button className="btn">
            <Plus /> Add business
          </button>
        </div>
      </form>

      <div className="cd">
        {/* {error && (
          <p role="alert" className="mut">
            Couldn’t load your businesses: {error}
          </p>
        )} */}
        {isLoading && <p className="mut">Loading businesses...</p>}
        {userData.businesses.length === 0 && (
          <p className="mut">No businesses yet. Add your first one above.</p>
        )}

        {userData.businesses.map((b) => {
          const selected = current?._id === b._id;
          return editing?.id === b._id ? (
            <form className="item row" key={b._id} onSubmit={rename}>
              <div>
                <input
                  autoFocus
                  required
                  minLength={2}
                  value={editing.name}
                  onChange={(e) =>
                    setEditing({ ...editing, name: e.target.value })
                  }
                  aria-label="New business name"
                />
              </div>
              <button className="btn s">Save</button>
              <button
                type="button"
                className="btn s o"
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
            </form>
          ) : (
            <div className={`item ${selected ? "sel" : ""}`} key={b._id}>
              <button
                type="button"
                className="go"
                aria-pressed={selected}
                onClick={() => select(b._id)}
              >
                <span>
                  <b>{b.businessName}</b>
                </span>
                {selected && <Badge>Selected</Badge>}
              </button>
              <button
                type="button"
                className="btn s o ic"
                aria-label={`Rename ${b.businessName}`}
                title="Rename"
                onClick={() => setEditing({ id: b._id, name: b.businessName })}
              >
                <Pencil />
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
