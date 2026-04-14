import { Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, MapPin, Phone, Truck } from "lucide-react";

const STEPS = [
  {
    id: "listed",
    label: "Food Listed",
    desc: "Donation submitted and visible to the community.",
    status: "done",
    icon: CheckCircle2,
  },
  {
    id: "matched",
    label: "Request Matched",
    desc: "A recipient has requested this food item.",
    status: "done",
    icon: CheckCircle2,
  },
  {
    id: "in-transit",
    label: "Food on the Way",
    desc: "The food is being collected and delivered to the recipient.",
    status: "active",
    icon: Truck,
  },
  {
    id: "delivered",
    label: "Delivered",
    desc: "Food has been received by the beneficiary.",
    status: "pending",
    icon: CheckCircle2,
  },
];

const ACTIVE_DELIVERIES = [
  {
    id: "trk-001",
    item: "Cooked Rice & Dal",
    quantity: "8 kg",
    from: "Green Kitchen, Sector 15",
    to: "Community Hall, Block B",
    estimatedTime: "~25 minutes",
    contact: "+91 98765 43210",
  },
  {
    id: "trk-002",
    item: "Fresh Vegetables",
    quantity: "5 kg",
    from: "Sunrise Market, Main Rd",
    to: "Hope Shelter, East End",
    estimatedTime: "~40 minutes",
    contact: "+91 91234 56789",
  },
];

export default function Tracking() {
  return (
    <div className="bg-background min-h-[calc(100vh-4rem)] py-12 px-4">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-2">
            Tracking
          </h1>
          <p className="text-muted-foreground text-lg">
            Monitor your food donations and deliveries in real-time.
          </p>
        </div>

        {/* Active delivery banner */}
        <div className="gradient-bg rounded-2xl border border-border p-6 mb-10 flex items-center gap-4 animate-fade-in">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shrink-0 animate-pulse">
            <Truck className="w-7 h-7 text-primary-foreground" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-xl text-foreground">
              Food is On the Way!
            </h2>
            <p className="text-muted-foreground mt-0.5">
              {ACTIVE_DELIVERIES.length} active deliveries are in progress right
              now.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Progress tracker */}
          <div className="bg-card rounded-2xl border border-border p-6 shadow-md">
            <h3 className="font-display font-semibold text-lg text-foreground mb-6">
              Delivery Progress
            </h3>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-border" />
              <div className="flex flex-col gap-6">
                {STEPS.map((step) => (
                  <div
                    key={step.id}
                    className="flex items-start gap-4 relative"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 transition-smooth ${
                        step.status === "done"
                          ? "bg-primary text-primary-foreground"
                          : step.status === "active"
                            ? "bg-primary/20 border-2 border-primary text-primary"
                            : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {step.status === "active" ? (
                        <Clock className="w-4 h-4" />
                      ) : (
                        <step.icon className="w-4 h-4" />
                      )}
                    </div>
                    <div className="pt-0.5 min-w-0">
                      <p
                        className={`font-semibold text-sm ${
                          step.status === "pending"
                            ? "text-muted-foreground"
                            : "text-foreground"
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {step.desc}
                      </p>
                      {step.status === "active" && (
                        <span className="inline-flex items-center gap-1 mt-1 text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                          In Progress
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Active deliveries list */}
          <div className="flex flex-col gap-4">
            <h3 className="font-display font-semibold text-lg text-foreground">
              Active Deliveries
            </h3>
            {ACTIVE_DELIVERIES.map((d) => (
              <div
                key={d.id}
                className="bg-card rounded-2xl border border-border p-5 shadow-md animate-slide-up"
              >
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div>
                    <h4 className="font-semibold text-foreground">{d.item}</h4>
                    <span className="text-sm text-muted-foreground">
                      {d.quantity}
                    </span>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 text-xs font-semibold border border-amber-100">
                    In Transit
                  </span>
                </div>
                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex items-start gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>
                      <span className="text-foreground font-medium">From:</span>{" "}
                      {d.from}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>
                      <span className="text-foreground font-medium">To:</span>{" "}
                      {d.to}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>ETA: {d.estimatedTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="w-4 h-4 text-muted-foreground shrink-0" />
                    <span>{d.contact}</span>
                  </div>
                </div>
              </div>
            ))}
            <div className="text-center pt-2">
              <Link
                to="/donate"
                className="btn-outline text-sm inline-flex"
                data-ocid="tracking-donate-link"
              >
                Add a Donation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
