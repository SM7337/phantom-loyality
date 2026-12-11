import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import {
  Building2,
  ChevronRight,
  Loader2,
  Plus,
  Search,
  Store,
} from "lucide-react";

function BusinessList() {
  const navigate = useNavigate();
  const [businesses, setBusinesses] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("/api/business/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch businesses");
        }

        setBusinesses(data.businesses || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, []);

  const filteredBusinesses = businesses.filter((business) =>
    business.businessName?.toLowerCase().includes(search.toLowerCase()),
  );
  const isActive = (business) => business.status === "active";
  const activeCount = businesses.filter(isActive).length;

  return (
    <div className="mx-auto max-w-7xl space-y-10">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="lh-app-kicker">Business management</p>
          <h1 className="lh-app-title">
            Your <em>businesses</em>
          </h1>
          <p className="lh-app-sub">
            A clear view of the businesses you manage.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/business/create")}
          className="lh-button self-start sm:self-auto"
        >
          <Plus size={16} /> Add business
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="lh-panel lh-stat">
          <div className="lh-stat-top">
            <span className="lh-stat-label">Total businesses</span>
            <span className="lh-icon-chip">
              <Building2 size={18} />
            </span>
          </div>
          <p className="lh-stat-value">{businesses.length}</p>
        </div>
        <div className="lh-panel lh-panel--accent lh-stat">
          <div className="lh-stat-top">
            <span className="lh-stat-label">Active businesses</span>
            <span className="lh-icon-chip">
              <Store size={18} />
            </span>
          </div>
          <p className="lh-stat-value">{activeCount}</p>
        </div>
      </div>

      <section className="lh-panel overflow-hidden">
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="lh-card-title">Business directory</h2>
            <p className="mt-2 text-xs text-[var(--lh-muted)]">
              Your registered businesses and their current status.
            </p>
          </div>
          <label className="lh-search sm:w-72">
            <Search size={15} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search businesses..."
              aria-label="Search businesses"
            />
          </label>
        </div>

        {loading ? (
          <div className="flex min-h-56 items-center justify-center gap-3 text-sm text-[var(--lh-muted)]">
            <Loader2 className="animate-spin text-primary" size={18} />
            Loading businesses...
          </div>
        ) : error ? (
          <div
            role="alert"
            className="flex min-h-56 flex-col items-center justify-center px-6 text-center"
          >
            <span className="lh-icon-chip border-error/30 text-error">
              <Store size={18} />
            </span>
            <p className="mt-4 text-sm font-semibold">
              We couldn’t load your businesses.
            </p>
            <p className="mt-1 max-w-md text-xs leading-5 text-[var(--lh-muted)]">
              {error}
            </p>
          </div>
        ) : filteredBusinesses.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-6 py-12 text-center">
            <span className="lh-icon-chip size-14">
              <Store size={22} />
            </span>
            <h3 className="lh-card-title mt-5">
              {search ? "No businesses found" : "Your directory is ready"}
            </h3>
            <p className="mt-2 max-w-sm text-sm text-[var(--lh-muted)]">
              {search
                ? "Try another search to find the business you’re looking for."
                : "When you register a business, it will appear here."}
            </p>
            {!search && (
              <button
                type="button"
                onClick={() => navigate("/business/create")}
                className="lh-button lh-button--outline lh-button--sm mt-6"
              >
                <Plus size={14} /> Add a business
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto px-3 pb-3">
            <table className="lh-table">
              <thead>
                <tr>
                  <th scope="col">Business</th>
                  <th scope="col">Category</th>
                  <th scope="col">Status</th>
                  <th scope="col">Added</th>
                  <th scope="col">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredBusinesses.map((business) => (
                  <tr key={business._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <span className="lh-row-icon">
                          <Store size={16} />
                        </span>
                        <span className="font-semibold">
                          {business.businessName}
                        </span>
                      </div>
                    </td>
                    <td className="lh-cell-muted">
                      {business.businessType || "Not specified"}
                    </td>
                    <td>
                      <span
                        className={`lh-pill ${isActive(business) ? "lh-pill--on" : "lh-pill--off"}`}
                      >
                        {isActive(business) ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="lh-cell-muted">
                      {business.createdAt
                        ? new Date(business.createdAt).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="text-right">
                      <button
                        type="button"
                        onClick={() => navigate(`/business/${business._id}`)}
                        className="lh-row-link"
                      >
                        Manage <ChevronRight size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-[var(--lh-border)] px-6 py-4 text-xs text-[var(--lh-muted)]">
          Showing {filteredBusinesses.length} of {businesses.length} businesses
        </div>
      </section>
    </div>
  );
}

export default BusinessList;
