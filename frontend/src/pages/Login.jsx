import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";

const input =
  "w-full bg-[#121816] border border-gray-700 focus:border-emerald-500 outline-none rounded-lg px-4 py-3 text-white placeholder-gray-500 transition";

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
    <div className="min-h-screen bg-[#0B0F0E] text-white flex flex-col items-center justify-center px-6">
      <Link to="/" className="text-3xl font-bold tracking-tight">
        Phantom <span className="text-emerald-500">Loyalty</span>
      </Link>

      <form onSubmit={handleSubmit} className="mt-8 w-full max-w-sm space-y-4">
        <h2 className="text-xl font-semibold">Welcome back</h2>

        {error && (
          <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2">
            {error}
          </p>
        )}

        <input
          className={input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className={input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          disabled={busy}
          className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-6 py-3 rounded-lg font-medium transition"
        >
          {busy ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm text-gray-400 text-center">
          No account?{" "}
          <Link to="/register" className="text-emerald-500 hover:underline">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
