import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Home,
  Loader2,
  ShieldCheck,
} from "lucide-react";

// import { useAuth } from "../../services/context/AuthContext";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();

  const {
    login,
    user,
    isAuthenticated,
  } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // If already logged in
  useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === "host") {
        navigate("/host");
      } else if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);
    setError("");

    const result = await login(email, password);

    setLoading(false);

    if (!result.success) {
      setError(result.message);
      return;
    }

    // if (result.user.role === "host") {
    //   navigate("/host");
    // } else if (result.user.role === "admin") {
    //   navigate("/admin");
    // } else {
    //   navigate("/");
    // }

    // Your existing Login.jsx already has role-based navigation, but let's make the traveler go to /dashboard.

    if (result.user.role === "host") {
  navigate("/host");
} else if (result.user.role === "admin") {
  navigate("/admin");
} else {
  navigate("/dashboard");
}

  };

  return (
    <div className="min-h-screen bg-stone-50">

      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-xl font-bold text-white">
              A
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Atithi
              </h1>

              <p className="text-xs text-gray-500">
                Stay Local. Travel Better.
              </p>
            </div>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-emerald-600"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>

        </div>
      </header>

      {/* Main */}
      <main className="flex justify-center px-6 py-12">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

          {/* Image */}
          <div className="relative hidden min-h-[650px] overflow-hidden bg-gray-900 lg:block">

            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
              alt="Atithi homestay"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />

            <div className="absolute inset-0 bg-black/40" />

            <div className="relative z-10 flex h-full flex-col justify-end p-12 text-white">

              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                <ShieldCheck size={24} />
              </div>

              <h2 className="text-4xl font-bold leading-tight">
                Welcome back
                <br />
                to Atithi.
              </h2>

              <p className="mt-5 max-w-md leading-7 text-gray-200">
                Your next authentic stay and local experience is waiting
                for you.
              </p>

            </div>
          </div>

          {/* Form */}
          <div className="flex items-center p-7 sm:p-10 lg:p-12">

            <div className="w-full">

              <div className="mb-8">

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Home size={24} />
                </div>

                <h2 className="text-3xl font-bold text-gray-900">
                  Welcome back
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Login to continue your Atithi journey.
                </p>

              </div>

              {/* Error */}
              {error && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* Email */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                  />
                </div>

                {/* Password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Password
                  </label>

                  <div className="relative">

                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError("");
                      }}
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-gray-200 px-4 py-3.5 pr-12 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>

                  </div>
                </div>

                {/* Forgot password */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2
                        className="animate-spin"
                        size={19}
                      />
                      Logging in...
                    </>
                  ) : (
                    "Login"
                  )}
                </button>

              </form>

              <p className="mt-7 text-center text-sm text-gray-500">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  Create one
                </Link>
              </p>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default Login;