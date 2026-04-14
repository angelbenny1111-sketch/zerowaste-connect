import { u as useRouter, r as reactExports, j as jsxRuntimeExports, d as addDonation } from "./index-Gfv_cxl2.js";
import { C as CircleCheck } from "./circle-check-DEmun72x.js";
import { P as Package } from "./package-DhZoQYRK.js";
import { S as Scale } from "./scale-CBQQSwkp.js";
import { M as MapPin } from "./map-pin-BQ_CT1fg.js";
const UNITS = ["kg", "lbs", "items", "boxes", "bags", "liters", "portions"];
function Donate() {
  const router = useRouter();
  const [form, setForm] = reactExports.useState({
    name: "",
    quantity: "",
    unit: "kg",
    location: ""
  });
  const [errors, setErrors] = reactExports.useState({});
  const [success, setSuccess] = reactExports.useState(false);
  const [submitting, setSubmitting] = reactExports.useState(false);
  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Food name is required.";
    if (!form.quantity.trim()) e.quantity = "Quantity is required.";
    else if (Number.isNaN(Number(form.quantity)) || Number(form.quantity) <= 0)
      e.quantity = "Enter a valid positive number.";
    if (!form.location.trim()) e.location = "Location is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      const donation = {
        id: `don_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: form.name.trim(),
        quantity: Number(form.quantity),
        unit: form.unit,
        location: form.location.trim(),
        timestamp: Date.now(),
        status: "available"
      };
      addDonation(donation);
      setForm({ name: "", quantity: "", unit: "kg", location: "" });
      setErrors({});
      setSuccess(true);
      setSubmitting(false);
    }, 500);
  }
  function handleAnother() {
    setSuccess(false);
  }
  if (success) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-4rem)] bg-background flex items-center justify-center px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md w-full bg-card rounded-2xl shadow-xl border border-border p-10 text-center flex flex-col items-center gap-5 animate-fade-in", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground", children: "Donation Listed!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Your food donation has been added to the available listings. Someone in need will find it soon. Thank you for your generosity!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 w-full mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleAnother,
            className: "btn-primary flex-1",
            "data-ocid": "donate-another",
            children: "Donate More"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => router.navigate({ to: "/request" }),
            className: "btn-outline flex-1",
            children: "View Listings"
          }
        )
      ] })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background min-h-[calc(100vh-4rem)] py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[640px] mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-2", children: "Donate Food" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg", children: "List surplus food for your community. Every donation makes a difference." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-2xl shadow-md border border-border p-6 sm:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSubmit,
        className: "flex flex-col gap-6",
        noValidate: true,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                htmlFor: "food-name",
                className: "text-sm font-semibold text-foreground flex items-center gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-primary" }),
                  "Food Name"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "food-name",
                type: "text",
                placeholder: "e.g., Cooked rice, Fresh vegetables, Bread",
                value: form.name,
                onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
                className: `w-full px-4 py-3 rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${errors.name ? "border-destructive" : "border-border"}`,
                "data-ocid": "donate-food-name"
              }
            ),
            errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-0.5", children: errors.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  htmlFor: "quantity",
                  className: "text-sm font-semibold text-foreground flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "w-4 h-4 text-primary" }),
                    "Quantity"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "quantity",
                  type: "number",
                  min: "0.1",
                  step: "0.1",
                  placeholder: "e.g., 5",
                  value: form.quantity,
                  onChange: (e) => setForm((f) => ({ ...f, quantity: e.target.value })),
                  className: `w-full px-4 py-3 rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${errors.quantity ? "border-destructive" : "border-border"}`,
                  "data-ocid": "donate-quantity"
                }
              ),
              errors.quantity && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-0.5", children: errors.quantity })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 w-28", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "unit",
                  className: "text-sm font-semibold text-foreground",
                  children: "Unit"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "unit",
                  value: form.unit,
                  onChange: (e) => setForm((f) => ({ ...f, unit: e.target.value })),
                  className: "w-full px-3 py-3 rounded-lg bg-input border border-border transition-smooth text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary",
                  "data-ocid": "donate-unit",
                  children: UNITS.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: u, children: u }, u))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                htmlFor: "location",
                className: "text-sm font-semibold text-foreground flex items-center gap-2",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }),
                  "Pickup Location"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "location",
                type: "text",
                placeholder: "e.g., 123 Main Street, Downtown",
                value: form.location,
                onChange: (e) => setForm((f) => ({ ...f, location: e.target.value })),
                className: `w-full px-4 py-3 rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${errors.location ? "border-destructive" : "border-border"}`,
                "data-ocid": "donate-location"
              }
            ),
            errors.location && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs mt-0.5", children: errors.location })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              disabled: submitting,
              className: "btn-primary w-full flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed",
              "data-ocid": "donate-submit",
              children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" }) : "Submit Donation"
            }
          )
        ]
      }
    ) })
  ] }) });
}
export {
  Donate as default
};
