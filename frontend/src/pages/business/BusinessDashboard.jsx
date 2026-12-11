import { Outlet, Navigate } from "react-router";
import { useAuth } from "../../context/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

export default function BusinessDashboard() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="lh-app flex items-center justify-center text-sm text-secondary/70">
        <span className="mr-3 size-4 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
        Loading your workspace...
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="lh-app">
      <Navbar />
      <div className="relative flex min-h-[calc(100vh-68px)] flex-col lg:flex-row">
        <Sidebar type="business" />
        <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
