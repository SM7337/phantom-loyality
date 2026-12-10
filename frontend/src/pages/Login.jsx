import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, ArrowRight, BadgeCheck, Swords } from "lucide-react";
import { useAuth } from "../context/useAuth";

const input =
  "mt-2 w-full rounded-lg border border-outline-variant bg-surface-container-low px-3.5 py-3 text-sm text-on-surface placeholder:text-secondary/35 transition focus:border-primary/60 focus:bg-surface-container";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="relative grid min-h-screen overflow-hidden lg:grid-cols-[1fr_0.9fr]">
      <div aria-hidden="true" className="grid-glow pointer-events-none absolute inset-0 opacity-60" />
      <section className="relative hidden flex-col justify-between border-r border-outline-variant/70 p-10 lg:flex xl:p-14">
        <Link to="/" className="flex items-center gap-3 self-start">
          <span className="flex size-9 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <Swords size={19} />
          </span>
          <span className="text-sm font-semibold tracking-[0.13em]">PHANTOM<span className="text-primary">.</span></span>
        </Link>
        <div className="relative z-10 max-w-xl">
          <p className="eyebrow">Good to have you back</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.08] tracking-[-0.05em] xl:text-6xl">
            Loyalty starts
            <br />
            with <span className="text-primary">showing up.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-secondary/65">
            Pick up where you left off. Your business, your team, and your
            community are right where you left them.
          </p>
          <div className="mt-10 flex items-center gap-3 rounded-xl border border-outline-variant bg-surface-container-low/75 p-4">
            <span className="rounded-lg bg-primary/10 p-2.5 text-primary"><BadgeCheck size={19} /></span>
            <div>
              <p className="text-sm font-medium">One account, every workspace</p>
              <p className="mt-1 text-xs text-secondary/55">Business tools and customer rewards together.</p>
            </div>
          </div>
        </div>
        <p className="text-xs text-secondary/40">PHANTOM LOYALTY · EARN. COLLECT. REDEEM.</p>
      </section>

      <section className="relative flex min-h-screen items-center justify-center px-5 py-12 sm:px-8">
        <Link to="/" className="absolute left-5 top-6 inline-flex items-center gap-2 text-xs text-secondary/55 transition hover:text-on-surface sm:left-8 lg:hidden">
          <ArrowLeft size={14} /> Back home
        </Link>
        <div className="fade-up w-full max-w-[390px]">
          <div className="mb-8 lg:hidden">
            <span className="flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary"><Swords size={20} /></span>
          </div>
          <p className="eyebrow">Your workspace awaits</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Welcome back</h2>
          <p className="mt-2 text-sm text-secondary/60">Sign in to continue to Phantom Loyalty.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {error && (
              <p role="alert" className="rounded-lg border border-error/25 bg-error/10 px-4 py-3 text-sm text-error">
                {error}
              </p>
            )}
            <label className="block text-xs font-medium text-secondary/80">
              Email address
              <input
                className={input}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className="block text-xs font-medium text-secondary/80">
              Password
              <input
                className={input}
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            <button
              type="submit"
              disabled={busy}
              className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition hover:brightness-110 disabled:cursor-wait disabled:opacity-55"
            >
              {busy ? "Signing in..." : "Sign in"}
              {!busy && <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-secondary/55">
            New to Phantom?{" "}
            <Link to="/register" className="font-medium text-primary transition hover:text-on-primary-container">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
