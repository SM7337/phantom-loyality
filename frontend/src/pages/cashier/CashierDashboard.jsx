import { Outlet, Navigate } from "react-router";
import { useAuth } from "../../context/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { ArrowRight, ScanLine, ShieldCheck, Sparkles } from "lucide-react";

export default function CashierDashboard() {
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
        <Sidebar type="cashier" />
        <main className="min-w-0 flex-1 px-5 py-7 sm:px-7 lg:px-10 lg:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function CashierOverview() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div>
        <p className="eyebrow">Cashier workspace</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Checkout</h1>
        <p className="mt-2 text-sm text-secondary/60">A clear view for quick, friendly service.</p>
      </div>
      <section className="surface-card relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden px-6 py-12 text-center">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,#81d99b0b,transparent_56%)]" />
        <div className="relative flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
          <ScanLine size={24} strokeWidth={1.7} />
        </div>
        <h2 className="relative mt-5 text-lg font-semibold">Ready when your customers are.</h2>
        <p className="relative mt-2 max-w-md text-sm leading-6 text-secondary/55">
          Your checkout tools will live here, making it simple to connect each
          visit with the rewards your customers love.
        </p>
        <div className="relative mt-7 flex flex-wrap items-center justify-center gap-2 text-xs text-secondary/55">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-3 py-1.5">
            <ShieldCheck size={13} className="text-primary" /> Secure workspace
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-3 py-1.5">
            <Sparkles size={13} className="text-tertiary" /> Loyalty made easy
          </span>
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="surface-card flex items-start gap-4 p-5">
          <span className="rounded-lg border border-outline-variant bg-surface-container-high p-2 text-primary"><ScanLine size={17} /></span>
          <div>
            <h3 className="text-sm font-medium">Quick checkout</h3>
            <p className="mt-1 text-xs leading-5 text-secondary/55">Help customers collect rewards as part of their visit.</p>
          </div>
          <ArrowRight size={15} className="ml-auto mt-1 text-secondary/35" />
        </div>
        <div className="surface-card flex items-start gap-4 p-5">
          <span className="rounded-lg border border-outline-variant bg-surface-container-high p-2 text-tertiary"><Sparkles size={17} /></span>
          <div>
            <h3 className="text-sm font-medium">A warmer welcome</h3>
            <p className="mt-1 text-xs leading-5 text-secondary/55">Every interaction is a chance to build a lasting connection.</p>
          </div>
          <ArrowRight size={15} className="ml-auto mt-1 text-secondary/35" />
        </div>
      </div>
    </div>
  );
}
