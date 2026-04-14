import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Heart,
  Leaf,
  Package,
  Recycle,
  Star,
  Users,
} from "lucide-react";

const STATS = [
  { value: "12,400+", label: "Meals Redistributed" },
  { value: "380+", label: "Active Donors" },
  { value: "92%", label: "Waste Reduction" },
];

const HOW_IT_WORKS = [
  {
    icon: Package,
    title: "List Surplus Food",
    desc: "Quickly add food items you have available — name, quantity, and pickup location.",
  },
  {
    icon: Users,
    title: "Community Requests",
    desc: "Local individuals and organizations browse available food and request what they need.",
  },
  {
    icon: Heart,
    title: "Impact Delivered",
    desc: "Food reaches families in need. Every donation tracked, every meal counted.",
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Restaurant Owner",
    quote:
      "We were throwing away kilos of food daily. ZeroWaste Connect helped us redirect it to families who truly need it.",
  },
  {
    name: "Marcus Chen",
    role: "Community Volunteer",
    quote:
      "The platform is incredibly easy to use. Within minutes I listed surplus from our event and it was claimed within the hour.",
  },
  {
    name: "Aisha Patel",
    role: "Food Bank Coordinator",
    quote:
      "This platform has transformed how our food bank sources donations. Real-time availability makes everything efficient.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="gradient-bg min-h-[85vh] flex items-center justify-center px-4 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-emerald-200/40 blur-3xl" />
        </div>
        <div className="max-w-[1200px] mx-auto text-center relative z-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
            <Leaf className="w-4 h-4" />
            Smart Food Redistribution Platform
          </div>
          <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl text-foreground leading-tight mb-6">
            Save Food, <span className="text-primary">Save Lives</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            ZeroWaste Connect bridges the gap between surplus food and
            communities in need. Donate, request, and track food redistribution
            — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="btn-primary inline-flex items-center gap-2 text-base"
              data-ocid="hero-signup-cta"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="btn-outline inline-flex items-center gap-2 text-base"
              data-ocid="hero-login-cta"
            >
              Sign In
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display font-bold text-2xl text-primary">
                  {s.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="bg-background py-20 px-4">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
              Why Food Donation Matters
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              One-third of all food produced globally is wasted. Meanwhile,
              millions go hungry every day. The solution already exists — it's
              about connection.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Recycle,
                title: "Reduce Waste",
                desc: "Surplus food from restaurants, events, and homes can feed families instead of filling landfills.",
                color: "text-emerald-600",
                bg: "bg-emerald-50",
              },
              {
                icon: Heart,
                title: "Feed Families",
                desc: "Your donation directly reaches individuals and families who need nourishment the most.",
                color: "text-rose-500",
                bg: "bg-rose-50",
              },
              {
                icon: Users,
                title: "Build Community",
                desc: "Create a culture of sharing and compassion that strengthens neighborhoods and social bonds.",
                color: "text-blue-500",
                bg: "bg-blue-50",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="card-elevated p-6 flex flex-col gap-4"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center`}
                >
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-muted/30 py-20 px-4">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Three simple steps to make your surplus food count.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <div
                key={step.title}
                className="flex flex-col items-center text-center gap-4"
              >
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-background py-20 px-4">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
              What Our Community Says
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="card-elevated p-6 flex flex-col gap-4"
              >
                <div className="flex gap-0.5">
                  {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                    <Star
                      key={k}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground italic leading-relaxed">
                  "{t.quote}"
                </p>
                <div className="mt-auto pt-2 border-t border-border">
                  <p className="font-semibold text-foreground text-sm">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary py-16 px-4">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-foreground mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of donors and recipients building a zero-waste
            community together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-primary-foreground text-primary font-semibold px-8 py-3 rounded-lg hover:bg-primary-foreground/90 transition-smooth"
              data-ocid="cta-signup"
            >
              Join ZeroWaste Connect
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
