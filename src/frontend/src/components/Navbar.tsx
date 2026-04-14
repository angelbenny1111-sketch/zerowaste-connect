import { Link, useRouter } from "@tanstack/react-router";
import { Leaf, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { getCurrentUser, removeCurrentUser } from "../utils/localStorage";

export function Navbar() {
  const router = useRouter();
  const user = getCurrentUser();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleLogout() {
    removeCurrentUser();
    router.navigate({ to: "/" });
  }

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group transition-smooth"
        >
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-md group-hover:shadow-lg transition-smooth">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-lg text-foreground tracking-tight block">
              ZeroWaste
            </span>
            <span className="text-xs text-primary font-semibold -mt-1 block">
              Connect
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground mr-2">
                Hi,{" "}
                <span className="font-semibold text-foreground">
                  {user.name}
                </span>
              </span>
              <Link
                to="/dashboard"
                className="text-sm font-medium text-foreground hover:text-primary transition-smooth px-3 py-1.5 rounded-lg hover:bg-primary/5"
                data-ocid="nav-dashboard"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                type="button"
                className="flex items-center gap-1.5 text-sm font-semibold text-destructive hover:bg-destructive/10 px-3 py-1.5 rounded-lg transition-smooth"
                data-ocid="nav-logout"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn-outline text-sm px-4 py-2"
                data-ocid="nav-login"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="btn-primary text-sm px-4 py-2"
                data-ocid="nav-signup"
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-smooth"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card border-t border-border px-4 py-3 flex flex-col gap-2 animate-fade-in">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground pb-1">
                Hi,{" "}
                <span className="font-semibold text-foreground">
                  {user.name}
                </span>
              </span>
              <Link
                to="/dashboard"
                className="text-sm font-medium text-foreground py-2 hover:text-primary transition-smooth"
                onClick={() => setMobileOpen(false)}
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-sm font-semibold text-destructive py-2 text-left"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-semibold text-foreground py-2 hover:text-primary transition-smooth"
                onClick={() => setMobileOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="btn-primary text-sm text-center py-2"
                onClick={() => setMobileOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
