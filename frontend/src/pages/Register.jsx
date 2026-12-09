import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";

const input =
  "w-full bg-[#121816] border border-gray-700 focus:border-emerald-500 outline-none rounded-lg px-4 py-3 text-white placeholder-gray-500 transition";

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

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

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
    <div className="min-h-screen bg-[#0B0F0E] text-white flex flex-col items-center justify-center px-6 py-10">
      <Link to="/" className="text-3xl font-bold tracking-tight">
        Phantom <span className="text-emerald-500">Loyalty</span>
      </Link>

      <form onSubmit={handleSubmit} className="mt-8 w-full max-w-sm space-y-4">
        <h2 className="text-xl font-semibold">Create your account</h2>

        {error && (
          <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2">
            {error}
          </p>
        )}

        <input
          className={input}
          placeholder="Username"
          value={form.username}
          onChange={set("username")}
          required
        />
        <input
          className={input}
          placeholder="Full name"
          value={form.name}
          onChange={set("name")}
          required
        />
        <input
          className={input}
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={set("email")}
          required
        />
        <input
          className={input}
          type="tel"
          placeholder="Phone (e.g. 0771234567)"
          value={form.phone}
          onChange={set("phone")}
          required
        />
        <input
          className={input}
          type="password"
          placeholder="Password (min 8 characters)"
          value={form.password}
          onChange={set("password")}
          required
        />

        <button
          disabled={busy}
          className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-6 py-3 rounded-lg font-medium transition"
        >
          {busy ? "Creating account..." : "Sign up"}
        </button>

        <p className="text-sm text-gray-400 text-center">
          Already registered?{" "}
          <Link to="/login" className="text-emerald-500 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
