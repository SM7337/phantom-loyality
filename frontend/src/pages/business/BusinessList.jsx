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
  const activeCount = businesses.filter(
    (business) => business.status === "active",
  ).length;

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Business management</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Your businesses
          </h1>
          <p className="mt-2 text-sm text-secondary/60">
            A clear view of the businesses you manage.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/business/create")}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary transition hover:brightness-110"
        >
          <Plus size={16} /> Add business
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="surface-card flex items-center justify-between p-5">
          <div>
            <p className="text-xs font-medium text-secondary/60">
              Total businesses
            </p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">
              {businesses.length}
            </p>
          </div>
          <span className="flex size-10 items-center justify-center rounded-xl border border-outline-variant bg-surface-container-high text-primary">
            <Building2 size={19} />
          </span>
        </div>
        <div className="surface-card flex items-center justify-between p-5">
          <div>
            <p className="text-xs font-medium text-secondary/60">
              Active businesses
            </p>
            <p className="mt-3 text-3xl font-semibold tracking-tight text-primary">
              {activeCount}
            </p>
          </div>
          <span className="flex size-10 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
            <Store size={19} />
          </span>
        </div>
      </div>

      <section className="surface-card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-outline-variant/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-sm font-semibold">Business directory</h2>
            <p className="mt-1 text-xs text-secondary/50">
              Your registered businesses and their current status.
            </p>
          </div>
          <label className="flex items-center gap-2.5 rounded-lg border border-outline-variant bg-surface-container-low px-3 py-2.5 text-secondary/50 transition focus-within:border-primary/45 sm:w-64">
            <Search size={15} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search businesses..."
              aria-label="Search businesses"
              className="min-w-0 flex-1 bg-transparent text-xs text-on-surface outline-none placeholder:text-secondary/35"
            />
          </label>
        </div>

        {loading ? (
          <div className="flex min-h-56 items-center justify-center gap-3 text-sm text-secondary/55">
            <Loader2 className="animate-spin text-primary" size={18} />
            Loading businesses...
          </div>
        ) : error ? (
          <div
            role="alert"
            className="flex min-h-56 flex-col items-center justify-center px-6 text-center"
          >
            <span className="flex size-11 items-center justify-center rounded-xl border border-error/20 bg-error/10 text-error">
              <Store size={19} />
            </span>
            <p className="mt-4 text-sm font-medium">
              We couldn’t load your businesses.
            </p>
            <p className="mt-1 max-w-md text-xs leading-5 text-secondary/55">
              {error}
            </p>
          </div>
        ) : filteredBusinesses.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-6 py-12 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 text-primary">
              <Store size={21} />
            </span>
            <h3 className="mt-4 text-sm font-semibold">
              {search ? "No businesses found" : "Your directory is ready"}
            </h3>
            <p className="mt-1 max-w-sm text-xs leading-5 text-secondary/55">
              {search
                ? "Try another search to find the business you’re looking for."
                : "When you register a business, it will appear here."}
            </p>
            {!search && (
              <button
                type="button"
                onClick={() => navigate("/business/create")}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container px-3.5 py-2 text-xs font-medium transition hover:border-primary/35 hover:bg-surface-container-high"
              >
                <Plus size={14} /> Add a business
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low text-[10px] font-medium uppercase tracking-[0.12em] text-secondary/45">
                <tr>
                  <th scope="col" className="px-5 py-3.5 sm:px-6">
                    Business
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Category
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    Added
                  </th>
                  <th scope="col" className="px-5 py-3.5"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/60">
                {filteredBusinesses.map((business) => (
                  <tr
                    key={business._id}
                    className="transition hover:bg-surface-container-low/70"
                  >
                    <td className="whitespace-nowrap px-5 py-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-high text-primary">
                          <Store size={16} />
                        </span>
                        <span className="text-sm font-medium">
                          {business.businessName}
                        </span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-secondary/65">
                      {business.businessType || "Not specified"}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium ${
                          business.status === "active"
                            ? "border-primary/20 bg-primary/5 text-primary"
                            : "border-warning/20 bg-warning/5 text-error"
                        }`}
                      >
                        <span className="size-1 rounded-full bg-current" />
                        {business.status ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-xs text-secondary/55">
                      {business.createdAt
                        ? new Date(business.createdAt).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <button
                        type="button"
                        onClick={() => navigate(`/business/${business._id}`)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-secondary/60 transition hover:text-primary cursor-pointer"
                      >
                        Manage <ChevronRight size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-outline-variant/70 px-5 py-3.5 text-[11px] text-secondary/45 sm:px-6">
          Showing {filteredBusinesses.length} of {businesses.length} businesses
        </div>
      </section>
    </div>
  );
}

export default BusinessList;
