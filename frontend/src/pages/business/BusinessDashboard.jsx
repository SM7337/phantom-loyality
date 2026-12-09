import { Outlet, Navigate } from "react-router";
import { useAuth } from "../../context/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

export default function BusinessDashboard() {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white">
      <Navbar />

      <div className="flex">
        <Sidebar type="business" />

        <main className="flex-1 p-8 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
