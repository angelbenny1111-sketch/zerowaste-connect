import { Link, useRouter } from "@tanstack/react-router";
import { AlertCircle, Eye, EyeOff, Leaf } from "lucide-react";
import { useState } from "react";
import { addUser, findUserByEmail } from "../utils/localStorage";

export default function Signup() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (findUserByEmail(form.email)) {
      setError("An account with this email already exists.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      addUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      router.navigate({ to: "/login" });
    }, 600);
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] gradient-bg flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md animate-slide-up">
        <div className="glass-card p-8 sm:p-10">
          <div className="flex flex-col items-center gap-3 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <Leaf className="w-7 h-7 text-primary-foreground" />
            </div>
            <div className="text-center">
              <h1 className="font-display font-bold text-2xl text-foreground">
                Create Account
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Join the ZeroWaste community today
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
                htmlFor="name"
                className="text-sm font-medium text-foreground"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-lg bg-white/60 backdrop-blur-sm border border-white/40 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-smooth text-foreground placeholder:text-muted-foreground"
                autoComplete="name"
                data-ocid="signup-name"
              />
            </div>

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
                data-ocid="signup-email"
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
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, password: e.target.value }))
                  }
                  className="w-full px-4 py-3 pr-12 rounded-lg bg-white/60 backdrop-blur-sm border border-white/40 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-smooth text-foreground placeholder:text-muted-foreground"
                  autoComplete="new-password"
                  data-ocid="signup-password"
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
              data-ocid="signup-submit"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary font-semibold hover:underline transition-smooth"
            >
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
