import { Link } from "react-router";

function Home() {
  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white flex flex-col items-center justify-center px-6">
      <h1 className="text-4xl font-bold tracking-tight">
        Phantom <span className="text-emerald-500">Loyalty</span>
      </h1>

      <p className="mt-4 text-gray-400 text-center max-w-md">
        A smarter way to manage customer loyalty and rewards.
      </p>

      <div className="flex gap-4 mt-8">
        <Link
          to="/login"
          className="bg-emerald-600 hover:bg-emerald-500 px-6 py-3 rounded-lg font-medium transition"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="border border-gray-700 hover:border-emerald-500 px-6 py-3 rounded-lg font-medium transition"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
}

export default Home;
