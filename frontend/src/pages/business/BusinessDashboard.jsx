import { Outlet, Navigate } from "react-router";
import { useAuth } from "../../context/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

export default function BusinessDashboard() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-sm text-secondary/60">
        <span className="mr-3 size-4 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
        Loading your workspace...
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-background text-on-background">
      <Navbar />
      <div className="flex min-h-[calc(100vh-68px)] flex-col lg:flex-row">
        <Sidebar type="business" />
        <main className="min-w-0 flex-1 px-5 py-7 sm:px-7 lg:px-10 lg:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
