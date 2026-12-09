import { Navigate } from "react-router";
import { useAuth } from "../context/useAuth";

function Dashboard() {
  const { user, loading, logout } = useAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white flex flex-col items-center justify-center px-6">
      <h1 className="text-3xl font-bold">
        Hello, <span className="text-emerald-500">{user.name}</span>
      </h1>
      <p className="mt-2 text-gray-400">{user.email}</p>
      <button
        onClick={logout}
        className="mt-8 border border-gray-700 hover:border-emerald-500 px-6 py-3 rounded-lg font-medium transition"
      >
        Log out
      </button>
    </div>
  );
}

export default Dashboard;
