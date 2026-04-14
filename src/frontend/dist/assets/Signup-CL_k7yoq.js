import { u as useRouter, r as reactExports, j as jsxRuntimeExports, L as Leaf, a as Link, f as findUserByEmail, b as addUser } from "./index-Gfv_cxl2.js";
import { C as CircleAlert, E as EyeOff, a as Eye } from "./eye-C_H6LS-l.js";
function Signup() {
  const router = useRouter();
  const [form, setForm] = reactExports.useState({ name: "", email: "", password: "" });
  const [error, setError] = reactExports.useState("");
  const [showPass, setShowPass] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  function handleSubmit(e) {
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
        password: form.password
      });
      router.navigate({ to: "/login" });
    }, 600);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[calc(100vh-4rem)] gradient-bg flex items-center justify-center px-4 py-12 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-40 -right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 w-full max-w-md animate-slide-up", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-8 sm:p-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-7 h-7 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground", children: "Create Account" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Join the ZeroWaste community today" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "flex flex-col gap-5",
          noValidate: true,
          children: [
            error && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-destructive/10 border border-destructive/20 text-destructive text-sm px-4 py-3 rounded-lg", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 shrink-0" }),
              error
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "name",
                  className: "text-sm font-medium text-foreground",
                  children: "Full Name"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "name",
                  type: "text",
                  placeholder: "Jane Doe",
                  value: form.name,
                  onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                  className: "w-full px-4 py-3 rounded-lg bg-white/60 backdrop-blur-sm border border-white/40 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-smooth text-foreground placeholder:text-muted-foreground",
                  autoComplete: "name",
                  "data-ocid": "signup-name"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "email",
                  className: "text-sm font-medium text-foreground",
                  children: "Email Address"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "email",
                  type: "email",
                  placeholder: "you@example.com",
                  value: form.email,
                  onChange: (e) => setForm((f) => ({ ...f, email: e.target.value })),
                  className: "w-full px-4 py-3 rounded-lg bg-white/60 backdrop-blur-sm border border-white/40 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-smooth text-foreground placeholder:text-muted-foreground",
                  autoComplete: "email",
                  "data-ocid": "signup-email"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "password",
                  className: "text-sm font-medium text-foreground",
                  children: "Password"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "password",
                    type: showPass ? "text" : "password",
                    placeholder: "Min. 6 characters",
                    value: form.password,
                    onChange: (e) => setForm((f) => ({ ...f, password: e.target.value })),
                    className: "w-full px-4 py-3 pr-12 rounded-lg bg-white/60 backdrop-blur-sm border border-white/40 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-smooth text-foreground placeholder:text-muted-foreground",
                    autoComplete: "new-password",
                    "data-ocid": "signup-password"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowPass((v) => !v),
                    className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
                    "aria-label": showPass ? "Hide password" : "Show password",
                    children: showPass ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-5 h-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-5 h-5" })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                disabled: loading,
                className: "btn-primary w-full flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed",
                "data-ocid": "signup-submit",
                children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" }) : "Create Account"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-6", children: [
        "Already have an account?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/login",
            className: "text-primary font-semibold hover:underline transition-smooth",
            children: "Log In"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  Signup as default
};
