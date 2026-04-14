import { Link, useRouter } from "@tanstack/react-router";
import { AlertCircle, Eye, EyeOff, Leaf } from "lucide-react";
import { useState } from "react";
import {
  findUserByEmail,
  getCurrentUser,
  setCurrentUser,
} from "../utils/localStorage";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  if (getCurrentUser()) {
    router.navigate({ to: "/dashboard" });
    return null;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.email.trim() || !form.password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }
    setLoading(true);
    // Validate against stored users
    setTimeout(() => {
      const user = findUserByEmail(form.email.trim());
      if (!user || user.password !== form.password) {
        setError("Invalid email or password. Please try again.");
        setLoading(false);
        return;
      }
      setCurrentUser({ name: user.name, email: user.email });
      router.navigate({ to: "/dashboard" });
    }, 600);
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] gradient-bg flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md animate-slide-up">
        {/* Glass card */}
        <div className="glass-card p-8 sm:p-10">
          {/* Logo */}
          <div className="flex flex-col items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <Leaf className="w-7 h-7 text-primary-foreground" />
            </div>
            <div className="text-center">
              <h1 className="font-display font-bold text-2xl text-foreground">
                Welcome back
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Sign in to your ZeroWaste account
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
            noValidate
          >
            {error && (
              <div className="flex items-center gap-2 bg-destructive/10 border border-destructive/20 text-destructive text-sm px-4 py-3 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-sm font-medium text-foreground"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-lg bg-white/60 backdrop-blur-sm border border-white/40 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-smooth text-foreground placeholder:text-muted-foreground"
                autoComplete="email"
                data-ocid="login-email"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-sm font-medium text-foreground"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, password: e.target.value }))
                  }
                  className="w-full px-4 py-3 pr-12 rounded-lg bg-white/60 backdrop-blur-sm border border-white/40 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-smooth text-foreground placeholder:text-muted-foreground"
                  autoComplete="current-password"
                  data-ocid="login-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              data-ocid="login-submit"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
              ) : (
                "Log In"
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-primary font-semibold hover:underline transition-smooth"
            >
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
