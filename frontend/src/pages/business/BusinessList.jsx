import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { Store, Plus, Search, ChevronRight, Loader2 } from "lucide-react";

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

        const response = await fetch(
          "http://localhost:5000/api/business/my-businesses",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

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

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-emerald-500 text-xs font-semibold tracking-[0.2em] mb-2">
            BUSINESS MANAGEMENT
          </p>

          <h1 className="text-3xl font-bold">Your Businesses</h1>

          <p className="text-gray-400 text-sm mt-2">
            View and manage all your registered businesses.
          </p>
        </div>

        <button
          onClick={() => navigate("/business/create")}
          className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-5 py-3 rounded-lg text-sm transition"
        >
          <Plus size={18} />
          Add Business
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="bg-[#111816] border border-white/10 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Total Businesses</p>

          <h2 className="text-3xl font-bold mt-3">{businesses.length}</h2>
        </div>

        <div className="bg-[#111816] border border-white/10 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Active Businesses</p>

          <h2 className="text-3xl font-bold mt-3 text-emerald-400">
            {businesses.filter((b) => b.status === "active").length}
          </h2>
        </div>
      </div>

      {/* Business List */}
      <section className="bg-[#111816] border border-white/10 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-white/10 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h2 className="font-semibold">Business Directory</h2>

            <p className="text-xs text-gray-500 mt-1">
              Your registered businesses.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#0B0F0E] border border-white/10 rounded-lg px-3 py-2">
            <Search size={17} className="text-gray-500" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search businesses..."
              className="bg-transparent outline-none text-sm text-white placeholder:text-gray-600 w-full sm:w-52"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-16 flex justify-center items-center gap-3 text-gray-400">
            <Loader2 className="animate-spin text-emerald-500" size={20} />
            Loading businesses...
          </div>
        ) : error ? (
          <div className="py-16 text-center">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        ) : filteredBusinesses.length === 0 ? (
          <div className="py-16 flex flex-col items-center text-center">
            <div className="bg-emerald-500/10 p-4 rounded-xl mb-4">
              <Store size={28} className="text-emerald-500" />
            </div>

            <h3 className="font-semibold">
              {search ? "No businesses found" : "No businesses yet"}
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              {search
                ? "Try searching with a different name."
                : "Register your first business to get started."}
            </p>

            {!search && (
              <button
                onClick={() => navigate("/business/create")}
                className="mt-5 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-5 py-3 rounded-lg text-sm transition"
              >
                <Plus size={16} className="inline mr-2" />
                Add Business
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#151D19] text-gray-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Business</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Created</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
                {filteredBusinesses.map((business) => (
                  <tr
                    key={business._id}
                    className="hover:bg-white/[0.02] transition"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                          <Store size={19} className="text-emerald-500" />
                        </div>

                        <span className="font-medium text-sm">
                          {business.businessName}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-400">
                      {business.businessType || "N/A"}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`text-xs px-3 py-1.5 rounded-full border ${
                          business.status === "active"
                            ? "text-emerald-400 bg-emerald-400/5 border-emerald-400/20"
                            : "text-amber-400 bg-amber-400/5 border-amber-400/20"
                        }`}
                      >
                        {business.status}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-sm text-gray-400">
                      {business.createdAt
                        ? new Date(business.createdAt).toLocaleDateString()
                        : "N/A"}
                    </td>

                    <td className="px-6 py-5">
                      <button
                        onClick={() => navigate(`/business/${business._id}`)}
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-emerald-400 transition"
                      >
                        Manage <ChevronRight size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="px-6 py-4 border-t border-white/10 text-xs text-gray-500">
          Showing {filteredBusinesses.length} of {businesses.length} businesses
        </div>
      </section>
    </div>
  );
}

export default BusinessList;
