import { c as createLucideIcon, r as reactExports, e as getDonations, j as jsxRuntimeExports, h as removeDonation } from "./index-Gfv_cxl2.js";
import { P as Package } from "./package-DhZoQYRK.js";
import { S as Scale } from "./scale-CBQQSwkp.js";
import { M as MapPin } from "./map-pin-BQ_CT1fg.js";
import { U as User } from "./user-Dj4kmuBH.js";
import { P as Phone } from "./phone-BIsSPuoO.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ]
];
const Inbox = createLucideIcon("inbox", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
];
const ShoppingBag = createLucideIcon("shopping-bag", __iconNode);
function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 6e4);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}
function Request() {
  const [donations, setDonations] = reactExports.useState(() => getDonations());
  const [forms, setForms] = reactExports.useState({});
  const [formErrors, setFormErrors] = reactExports.useState({});
  const [requested, setRequested] = reactExports.useState({});
  function getForm(id) {
    return forms[id] ?? {
      requesterName: "",
      requesterLocation: "",
      requesterContact: ""
    };
  }
  function updateForm(id, field, value) {
    setForms((prev) => ({ ...prev, [id]: { ...getForm(id), [field]: value } }));
  }
  function validate(id) {
    const f = getForm(id);
    const e = {};
    if (!f.requesterName.trim()) e.requesterName = "Name is required.";
    if (!f.requesterLocation.trim())
      e.requesterLocation = "Location is required.";
    if (!f.requesterContact.trim()) e.requesterContact = "Contact is required.";
    setFormErrors((prev) => ({ ...prev, [id]: e }));
    return Object.keys(e).length === 0;
  }
  function handleRequest(id) {
    if (!validate(id)) return;
    setRequested((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      removeDonation(id);
      setDonations(getDonations());
      setRequested((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 800);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background min-h-[calc(100vh-4rem)] py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-2", children: "Available Food" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg", children: "Browse surplus food listings near you. Request what you need — free of charge." })
    ] }),
    donations.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-2xl border border-border p-16 flex flex-col items-center gap-4 text-center",
        "data-ocid": "request-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { className: "w-10 h-10 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-xl text-foreground", children: "No Listings Yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm", children: "There are no food donations available right now. Check back soon, or be the first to donate!" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: donations.map((d) => {
      var _a, _b, _c, _d, _e, _f;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-2xl border border-border shadow-md overflow-hidden animate-fade-in",
          "data-ocid": `request-item-${d.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 border-b border-border flex items-start gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-6 h-6 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-lg text-foreground truncate", children: d.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "w-3.5 h-3.5" }),
                    d.quantity,
                    " ",
                    d.unit
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5" }),
                    d.location
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mt-1 block", children: timeAgo(d.timestamp) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold", children: "Available" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex flex-col gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-1", children: "Request This Food" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: `name-${d.id}`,
                      className: "text-xs font-medium text-foreground",
                      children: "Your Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: `name-${d.id}`,
                        type: "text",
                        placeholder: "Your name",
                        value: getForm(d.id).requesterName,
                        onChange: (e) => updateForm(d.id, "requesterName", e.target.value),
                        className: `w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${((_a = formErrors[d.id]) == null ? void 0 : _a.requesterName) ? "border-destructive" : "border-border"}`,
                        "data-ocid": `request-name-${d.id}`
                      }
                    )
                  ] }),
                  ((_b = formErrors[d.id]) == null ? void 0 : _b.requesterName) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs", children: formErrors[d.id].requesterName })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: `location-${d.id}`,
                      className: "text-xs font-medium text-foreground",
                      children: "Your Location"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: `location-${d.id}`,
                        type: "text",
                        placeholder: "Your location",
                        value: getForm(d.id).requesterLocation,
                        onChange: (e) => updateForm(
                          d.id,
                          "requesterLocation",
                          e.target.value
                        ),
                        className: `w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${((_c = formErrors[d.id]) == null ? void 0 : _c.requesterLocation) ? "border-destructive" : "border-border"}`,
                        "data-ocid": `request-location-${d.id}`
                      }
                    )
                  ] }),
                  ((_d = formErrors[d.id]) == null ? void 0 : _d.requesterLocation) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs", children: formErrors[d.id].requesterLocation })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: `contact-${d.id}`,
                      className: "text-xs font-medium text-foreground",
                      children: "Contact Number"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: `contact-${d.id}`,
                        type: "text",
                        placeholder: "Contact number",
                        value: getForm(d.id).requesterContact,
                        onChange: (e) => updateForm(d.id, "requesterContact", e.target.value),
                        className: `w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${((_e = formErrors[d.id]) == null ? void 0 : _e.requesterContact) ? "border-destructive" : "border-border"}`,
                        "data-ocid": `request-contact-${d.id}`
                      }
                    )
                  ] }),
                  ((_f = formErrors[d.id]) == null ? void 0 : _f.requesterContact) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive text-xs", children: formErrors[d.id].requesterContact })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => handleRequest(d.id),
                  disabled: requested[d.id],
                  className: "btn-primary mt-1 flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed",
                  "data-ocid": `request-btn-${d.id}`,
                  children: requested[d.id] ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4" }),
                    "Request This Food"
                  ] })
                }
              )
            ] })
          ]
        },
        d.id
      );
    }) })
  ] }) });
}
export {
  Request as default
};
