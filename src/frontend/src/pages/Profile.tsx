import {
  Calendar,
  HeartHandshake,
  Leaf,
  Mail,
  TrendingUp,
  User,
} from "lucide-react";
import { getCurrentUser, getDonations } from "../utils/localStorage";

export default function Profile() {
  const user = getCurrentUser();
  const donations = getDonations();
  const joinDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const STATS = [
    {
      label: "Total Donations",
      value: donations.length,
      icon: HeartHandshake,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Food Shared (est.)",
      value: `${donations.reduce((s, d) => s + d.quantity, 0)} units`,
      icon: Leaf,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Impact Score",
      value: Math.min(donations.length * 15 + 40, 100),
      icon: TrendingUp,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Member Since",
      value: joinDate,
      icon: Calendar,
      color: "text-violet-600",
      bg: "bg-violet-50",
    },
  ];

  return (
    <div className="bg-background min-h-[calc(100vh-4rem)] py-12 px-4">
      <div className="max-w-[720px] mx-auto">
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-2">
            Profile
          </h1>
          <p className="text-muted-foreground text-lg">
            Your personal information and impact stats.
          </p>
        </div>

        {/* Profile card */}
        <div className="bg-card rounded-2xl border border-border shadow-md p-6 sm:p-8 mb-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center shrink-0 shadow-md">
              <User className="w-12 h-12 text-primary" />
            </div>
            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-display font-bold text-2xl text-foreground mb-1">
                {user?.name ?? "Anonymous User"}
              </h2>
              <div className="flex items-center justify-center sm:justify-start gap-2 text-muted-foreground mb-3">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{user?.email ?? "No email"}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                <Leaf className="w-3.5 h-3.5" />
                ZeroWaste Community Member
              </div>
            </div>
          </div>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-card rounded-2xl border border-border p-5 shadow-sm flex flex-col gap-3 animate-slide-up"
            >
              <div
                className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}
              >
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent donations */}
        <div className="bg-card rounded-2xl border border-border shadow-md p-6">
          <h3 className="font-display font-semibold text-lg text-foreground mb-4">
            Recent Donations
          </h3>
          {donations.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">
              No donations yet. Start contributing to your community!
            </p>
          ) : (
            <div className="flex flex-col divide-y divide-border">
              {donations
                .slice(-5)
                .reverse()
                .map((d) => (
                  <div
                    key={d.id}
                    className="py-3 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-foreground text-sm truncate">
                        {d.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {d.location}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-semibold text-primary">
                        {d.quantity} {d.unit}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(d.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
