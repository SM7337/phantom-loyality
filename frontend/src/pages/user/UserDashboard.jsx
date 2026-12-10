import { Outlet, Navigate } from "react-router";
import { useAuth } from "../../context/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { ArrowRight, Gift, History, Sparkles, WalletCards } from "lucide-react";

export default function UserDashboard() {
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
        <Sidebar type="user" />
        <main className="min-w-0 flex-1 px-5 py-7 sm:px-7 lg:px-10 lg:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function UserOverview() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div>
        <p className="eyebrow">Customer workspace</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Your rewards</h1>
        <p className="mt-2 text-sm text-secondary/60">The little things you love, all in one place.</p>
      </div>
      <section className="surface-card relative overflow-hidden p-6 sm:p-8">
        <div aria-hidden="true" className="absolute -right-16 -top-20 size-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/10 px-3 py-1.5 text-[10px] font-medium tracking-[0.12em] text-on-primary-container">
              <WalletCards size={13} /> YOUR LOYALTY WALLET
            </span>
            <h2 className="mt-5 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">Good things are worth coming back for.</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-secondary/60">
              Your rewards and visit history will show up here as you discover
              and support the businesses you love.
            </p>
          </div>
          <div className="relative flex size-24 shrink-0 items-center justify-center self-start rounded-2xl border border-primary/15 bg-surface-container-high text-primary sm:self-auto">
            <Gift size={36} strokeWidth={1.4} />
            <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full border border-outline-variant bg-surface text-primary"><Sparkles size={12} /></span>
          </div>
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="surface-card flex items-start gap-4 p-5">
          <span className="rounded-lg border border-outline-variant bg-surface-container-high p-2 text-primary"><Gift size={17} /></span>
          <div>
            <h3 className="text-sm font-medium">Rewards</h3>
            <p className="mt-1 text-xs leading-5 text-secondary/55">Your available offers and loyalty rewards will appear here.</p>
          </div>
          <ArrowRight size={15} className="ml-auto mt-1 text-secondary/35" />
        </div>
        <div className="surface-card flex items-start gap-4 p-5">
          <span className="rounded-lg border border-outline-variant bg-surface-container-high p-2 text-tertiary"><History size={17} /></span>
          <div>
            <h3 className="text-sm font-medium">Visit history</h3>
            <p className="mt-1 text-xs leading-5 text-secondary/55">Keep track of the places you visit and the points you earn.</p>
          </div>
          <ArrowRight size={15} className="ml-auto mt-1 text-secondary/35" />
        </div>
      </div>
    </div>
  );
}
