import { c as createLucideIcon, g as getCurrentUser, j as jsxRuntimeExports, a as Link } from "./index-Gfv_cxl2.js";
import { M as MapPin } from "./map-pin-BQ_CT1fg.js";
import { U as User } from "./user-Dj4kmuBH.js";
import { A as ArrowRight } from "./arrow-right-B4hkm5xu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16", key: "1ifwr1" }],
  [
    "path",
    {
      d: "m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9",
      key: "17abbs"
    }
  ],
  ["path", { d: "m2 15 6 6", key: "10dquu" }],
  [
    "path",
    {
      d: "M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z",
      key: "1h3036"
    }
  ]
];
const HandHeart = createLucideIcon("hand-heart", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m15 11-1 9", key: "5wnq3a" }],
  ["path", { d: "m19 11-4-7", key: "cnml18" }],
  ["path", { d: "M2 11h20", key: "3eubbj" }],
  ["path", { d: "m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4", key: "yiazzp" }],
  ["path", { d: "M4.5 15.5h15", key: "13mye1" }],
  ["path", { d: "m5 11 4-7", key: "116ra9" }],
  ["path", { d: "m9 11 1 9", key: "1ojof7" }]
];
const ShoppingBasket = createLucideIcon("shopping-basket", __iconNode);
const CARDS = [
  {
    to: "/donate",
    icon: HandHeart,
    title: "Donate Food",
    desc: "Schedule a new donation or manage active ones. Keep track of your contributions.",
    cta: "Donate Now",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    ocid: "dashboard-donate"
  },
  {
    to: "/request",
    icon: ShoppingBasket,
    title: "Available Food",
    desc: "Browse available surplus food listings in your area. Reserve items for pickup.",
    cta: "Explore Listings",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    ocid: "dashboard-request"
  },
  {
    to: "/tracking",
    icon: MapPin,
    title: "Tracking",
    desc: "Monitor ongoing food donations and deliveries in real-time. View pickup status.",
    cta: "View Map",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
    ocid: "dashboard-tracking"
  },
  {
    to: "/profile",
    icon: User,
    title: "Profile",
    desc: "View and edit your personal information, impact stats, and preferred settings.",
    cta: "Manage Profile",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    ocid: "dashboard-profile"
  }
];
function Dashboard() {
  const user = getCurrentUser();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-[calc(100vh-4rem)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "gradient-bg py-12 px-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-2", children: [
        "Welcome back,",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: (user == null ? void 0 : user.name) ?? "Friend" }),
        " 👋"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg", children: "Together, we reduce waste and share abundance. What would you like to do today?" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[1200px] mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-xl text-foreground mb-6", children: "Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6", children: CARDS.map((card) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: card.to,
          className: `card-elevated p-6 flex flex-col gap-5 border ${card.border} group`,
          "data-ocid": card.ocid,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `w-14 h-14 rounded-2xl ${card.bg} flex items-center justify-center shrink-0`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(card.icon, { className: `w-7 h-7 ${card.color}` })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-xl text-foreground mb-1", children: card.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: card.desc })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `inline-flex items-center gap-2 text-sm font-semibold ${card.color} group-hover:gap-3 transition-smooth`,
                children: [
                  card.cta,
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            )
          ]
        },
        card.to
      )) })
    ] }) })
  ] });
}
export {
  Dashboard as default
};
