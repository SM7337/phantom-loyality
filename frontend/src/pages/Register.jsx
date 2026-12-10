import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, ArrowRight, BadgeCheck, Swords } from "lucide-react";
import { useAuth } from "../context/useAuth";

const input =
  "mt-2 w-full rounded-lg border border-outline-variant bg-surface-container-low px-3.5 py-3 text-sm text-on-surface placeholder:text-secondary/35 transition focus:border-primary/60 focus:bg-surface-container";

function Register() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) =>
    setForm((current) => ({ ...current, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signup(form);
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
          <p className="eyebrow">A better kind of loyalty</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.08] tracking-[-0.05em] xl:text-6xl">
            Good things
            <br />
            come back <span className="text-primary">around.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-7 text-secondary/65">
            Start building stronger connections between the businesses you
            love and the people who make them special.
          </p>
          <div className="mt-10 space-y-4">
            {["A home for your loyalty rewards", "One account for every role", "A simple way to stay connected"].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-secondary/75">
                <BadgeCheck size={17} className="shrink-0 text-primary" />
                {item}
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-secondary/40">PHANTOM LOYALTY · EARN. COLLECT. REDEEM.</p>
      </section>

      <section className="relative flex min-h-screen items-center justify-center px-5 py-12 sm:px-8">
        <Link to="/" className="absolute left-5 top-6 inline-flex items-center gap-2 text-xs text-secondary/55 transition hover:text-on-surface sm:left-8 lg:hidden">
          <ArrowLeft size={14} /> Back home
        </Link>
        <div className="fade-up w-full max-w-[410px]">
          <div className="mb-7 lg:hidden">
            <span className="flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary"><Swords size={20} /></span>
          </div>
          <p className="eyebrow">Start something good</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Create your account</h2>
          <p className="mt-2 text-sm text-secondary/60">It only takes a moment to get started.</p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            {error && (
              <p role="alert" className="rounded-lg border border-error/25 bg-error/10 px-4 py-3 text-sm text-error">
                {error}
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-medium text-secondary/80">
                Username
                <input className={input} name="username" autoComplete="username" placeholder="Choose a username" value={form.username} onChange={set("username")} required />
              </label>
              <label className="block text-xs font-medium text-secondary/80">
                Full name
                <input className={input} name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={set("name")} required />
              </label>
            </div>
            <label className="block text-xs font-medium text-secondary/80">
              Email address
              <input className={input} type="email" name="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set("email")} required />
            </label>
            <label className="block text-xs font-medium text-secondary/80">
              Phone number
              <input className={input} type="tel" name="phone" autoComplete="tel" placeholder="0771234567" value={form.phone} onChange={set("phone")} required />
            </label>
            <label className="block text-xs font-medium text-secondary/80">
              Password
              <input className={input} type="password" name="password" autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={set("password")} minLength={8} required />
            </label>
            <button
              type="submit"
              disabled={busy}
              className="group mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition hover:brightness-110 disabled:cursor-wait disabled:opacity-55"
            >
              {busy ? "Creating account..." : "Create account"}
              {!busy && <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-secondary/55">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-primary transition hover:text-on-primary-container">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Register;
