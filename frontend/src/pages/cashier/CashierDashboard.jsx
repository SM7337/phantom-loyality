import { Outlet, Navigate } from "react-router";
import { useAuth } from "../../context/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

export default function CashierDashboard() {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white">
      <Navbar />

      <div className="flex">
        <Sidebar type="cashier" />

        <main className="flex-1 min-w-0 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
