import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  HandHeart,
  MapPin,
  ShoppingBasket,
  User,
} from "lucide-react";
import { getCurrentUser } from "../utils/localStorage";

const CARDS = [
  {
    to: "/donate" as const,
    icon: HandHeart,
    title: "Donate Food",
    desc: "Schedule a new donation or manage active ones. Keep track of your contributions.",
    cta: "Donate Now",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    ocid: "dashboard-donate",
  },
  {
    to: "/request" as const,
    icon: ShoppingBasket,
    title: "Available Food",
    desc: "Browse available surplus food listings in your area. Reserve items for pickup.",
    cta: "Explore Listings",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    ocid: "dashboard-request",
  },
  {
    to: "/tracking" as const,
    icon: MapPin,
    title: "Tracking",
    desc: "Monitor ongoing food donations and deliveries in real-time. View pickup status.",
    cta: "View Map",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
    ocid: "dashboard-tracking",
  },
  {
    to: "/profile" as const,
    icon: User,
    title: "Profile",
    desc: "View and edit your personal information, impact stats, and preferred settings.",
    cta: "Manage Profile",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    ocid: "dashboard-profile",
  },
];

export default function Dashboard() {
  const user = getCurrentUser();

  return (
    <div className="bg-background min-h-[calc(100vh-4rem)]">
      {/* Header banner */}
      <section className="gradient-bg py-12 px-4 border-b border-border">
        <div className="max-w-[1200px] mx-auto">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-2">
            Welcome back,{" "}
            <span className="text-primary">{user?.name ?? "Friend"}</span> 👋
          </h1>
          <p className="text-muted-foreground text-lg">
            Together, we reduce waste and share abundance. What would you like
            to do today?
          </p>
        </div>
      </section>

      {/* Cards grid */}
      <section className="py-12 px-4">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-display font-semibold text-xl text-foreground mb-6">
            Dashboard
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CARDS.map((card) => (
              <Link
                key={card.to}
                to={card.to}
                className={`card-elevated p-6 flex flex-col gap-5 border ${card.border} group`}
                data-ocid={card.ocid}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 rounded-2xl ${card.bg} flex items-center justify-center shrink-0`}
                  >
                    <card.icon className={`w-7 h-7 ${card.color}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-xl text-foreground mb-1">
                      {card.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <div
                  className={`inline-flex items-center gap-2 text-sm font-semibold ${card.color} group-hover:gap-3 transition-smooth`}
                >
                  {card.cta}
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
