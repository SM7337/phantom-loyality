import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, ArrowRight, BadgeCheck, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/useAuth";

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
  const [showPassword, setShowPassword] = useState(false);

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
    <main className="lh-auth-page">
      <section className="lh-auth-story" aria-label="Phantom Loyalty">
        <Link className="lh-logo lh-auth-logo" to="/" aria-label="Phantom Loyalty home">
          PHANTOM<b>360</b>
        </Link>
        <div className="lh-auth-orbit" aria-hidden="true">
          <div className="lh-auth-orbit-ring">
            <span>360</span>
          </div>
        </div>
        <div className="lh-auth-story-copy">
          <p className="lh-auth-kicker">A better kind of loyalty</p>
          <h1>
            Good things
            <br />
            come back <em>around.</em>
          </h1>
          <p className="lh-auth-story-text">
            Start building stronger connections between the businesses you love
            and the people who make them special.
          </p>
          <div className="lh-auth-benefits">
            {["A home for your loyalty rewards", "One account for every role", "A simple way to stay connected"].map((item) => (
              <div key={item}>
                <BadgeCheck size={17} />
                {item}
              </div>
            ))}
          </div>
        </div>
        <p className="lh-auth-footer-copy">Earn · Collect · Redeem · Ascend</p>
      </section>

      <section className="lh-auth-panel">
        <Link to="/" className="lh-auth-back">
          <ArrowLeft size={14} /> Back home
        </Link>
        <div className="lh-auth-card lh-auth-card--register">
          <p className="lh-auth-kicker">Start something good</p>
          <h2>Create your account</h2>
          <p className="lh-auth-intro">It only takes a moment to get started.</p>

          <form onSubmit={handleSubmit} className="lh-auth-form">
            {error && (
              <p role="alert" className="lh-auth-error">
                {error}
              </p>
            )}
            <div className="lh-auth-grid">
              <label className="lh-auth-field">
                Username
                <input name="username" autoComplete="username" placeholder="Choose a username" value={form.username} onChange={set("username")} required />
              </label>
              <label className="lh-auth-field">
                Full name
                <input name="name" autoComplete="name" placeholder="Your name" value={form.name} onChange={set("name")} required />
              </label>
            </div>
            <label className="lh-auth-field">
              Email address
              <input type="email" name="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set("email")} required />
            </label>
            <label className="lh-auth-field">
              Phone number
              <input type="tel" name="phone" autoComplete="tel" placeholder="0771234567" value={form.phone} onChange={set("phone")} required />
            </label>
            <label className="lh-auth-field">
              Password
              <span className="lh-auth-password">
                <input type={showPassword ? "text" : "password"} name="password" autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={set("password")} minLength={8} required />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </span>
            </label>
            <button
              type="submit"
              disabled={busy}
              className="lh-button lh-auth-submit"
            >
              {busy ? "Creating account..." : "Create account"}
              {!busy && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="lh-auth-switch">
            Already have an account?{" "}
            <Link to="/login">
              Sign in
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Register;
