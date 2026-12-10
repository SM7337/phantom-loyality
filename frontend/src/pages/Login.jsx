import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowLeft, ArrowRight, BadgeCheck, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/useAuth";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
          <p className="lh-auth-kicker">Good to have you back</p>
          <h1>
            Loyalty starts
            <br />
            with <em>showing up.</em>
          </h1>
          <p className="lh-auth-story-text">
            Pick up where you left off. Your business, your team, and your
            community are right where you left them.
          </p>
          <div className="lh-auth-proof">
            <BadgeCheck size={20} />
            <span>
              <strong>One account, every workspace</strong>
              <small>Business tools and customer rewards together.</small>
            </span>
          </div>
        </div>
        <p className="lh-auth-footer-copy">Earn · Collect · Redeem · Ascend</p>
      </section>

      <section className="lh-auth-panel">
        <Link to="/" className="lh-auth-back">
          <ArrowLeft size={14} /> Back home
        </Link>
        <div className="lh-auth-card">
          <p className="lh-auth-kicker">Your workspace awaits</p>
          <h2>Welcome back</h2>
          <p className="lh-auth-intro">Sign in to continue to Phantom Loyalty.</p>

          <form onSubmit={handleSubmit} className="lh-auth-form">
            {error && (
              <p role="alert" className="lh-auth-error">
                {error}
              </p>
            )}
            <label className="lh-auth-field">
              Email address
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label className="lh-auth-field">
              Password
              <span className="lh-auth-password">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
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
              {busy ? "Signing in..." : "Sign in"}
              {!busy && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="lh-auth-switch">
            New to Phantom?{" "}
            <Link to="/register">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
