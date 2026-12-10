import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CreditCard,
  Gift,
  Sparkles,
  Swords,
} from "lucide-react";
import { Link } from "react-router";

function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="grid-glow pointer-events-none absolute inset-x-0 top-0 h-[760px]" />
      <header className="relative z-10 mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <Swords size={19} />
          </span>
          <span className="text-sm font-semibold tracking-[0.13em]">
            PHANTOM<span className="text-primary">.</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link to="/login" className="rounded-lg px-4 py-2 text-sm text-secondary/80 transition hover:text-on-surface">
            Log in
          </Link>
          <Link
            to="/register"
            className="rounded-lg border border-outline/35 bg-surface-container-high/80 px-4 py-2 text-sm font-medium transition hover:border-primary/40 hover:bg-surface-container-highest"
          >
            Get started <ArrowUpRight className="ml-1 inline" size={14} />
          </Link>
        </nav>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-32 lg:pt-28">
        <div className="fade-up relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs text-on-primary-container">
            <Sparkles size={13} className="text-primary" />
            Loyalty, without the noise
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-[4.5rem]">
            Make every
            <br />
            customer <span className="text-primary">count.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-secondary/70 sm:text-lg sm:leading-8">
            A quieter, smarter way to bring businesses and their best customers
            closer. Earn rewards. Build something lasting.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/register"
              className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition hover:brightness-110"
            >
              Create your account
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link to="/login" className="rounded-lg px-5 py-3 text-sm font-medium text-secondary/75 transition hover:bg-surface-container-high hover:text-on-surface">
              Sign in
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-2 text-xs text-secondary/45">
            <BadgeCheck size={15} className="text-primary/80" />
            Built for businesses, cashiers, and customers
          </div>
        </div>

        <div className="fade-up-delay relative mx-auto w-full max-w-[480px]">
          <div aria-hidden="true" className="absolute -inset-12 rounded-full bg-primary/5 blur-3xl" />
          <div className="surface-card relative overflow-hidden p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-outline-variant/70 pb-5">
              <div>
                <p className="text-xs text-secondary/55">CUSTOMER WALLET</p>
                <p className="mt-1 text-sm font-medium">Your loyalty, in one place</p>
              </div>
              <span className="rounded-lg border border-primary/15 bg-primary/10 p-2 text-primary">
                <CreditCard size={18} />
              </span>
            </div>
            <div className="my-6 rounded-xl border border-primary/15 bg-gradient-to-br from-surface-container-high to-surface-container-low p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.16em] text-secondary/55">PHANTOM MEMBER</p>
                  <p className="mt-3 text-lg font-semibold">Every visit adds up.</p>
                </div>
                <Swords size={18} className="text-primary" />
              </div>
              <div className="mt-8 flex items-end justify-between">
                <div>
                  <p className="text-xs text-secondary/55">AVAILABLE POINTS</p>
                  <p className="mt-1 text-3xl font-semibold tracking-tight">1,240</p>
                </div>
                <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-on-primary-container">Rewards member</span>
              </div>
              <div className="mt-5 h-1 overflow-hidden rounded-full bg-surface-bright">
                <div className="h-full w-2/3 rounded-full bg-primary" />
              </div>
              <p className="mt-2 text-[11px] text-secondary/50">Just a preview of what’s possible</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-outline-variant/70 bg-surface-container-low/70 p-4">
                <Gift size={17} className="text-primary" />
                <p className="mt-3 text-sm font-medium">Meaningful rewards</p>
                <p className="mt-1 text-xs text-secondary/55">Give every point a purpose.</p>
              </div>
              <div className="rounded-xl border border-outline-variant/70 bg-surface-container-low/70 p-4">
                <BadgeCheck size={17} className="text-tertiary" />
                <p className="mt-3 text-sm font-medium">Simple to manage</p>
                <p className="mt-1 text-xs text-secondary/55">Tools for your whole team.</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-outline-variant bg-surface-container px-4 py-3 shadow-xl sm:block">
            <p className="text-[10px] tracking-wider text-secondary/55">MADE FOR MOMENTS THAT MATTER</p>
            <p className="mt-1 text-xs text-on-surface">A little more connection, every day.</p>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-outline-variant/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-secondary/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>PHANTOM LOYALTY</span>
          <span>Earn. Collect. Redeem. Ascend.</span>
        </div>
      </footer>
    </main>
  );
}

export default Home;
