import { useRouter } from "@tanstack/react-router";
import { CheckCircle2, MapPin, Package, Scale } from "lucide-react";
import { useState } from "react";
import type { Donation } from "../types";
import { addDonation } from "../utils/localStorage";

const UNITS = ["kg", "lbs", "items", "boxes", "bags", "liters", "portions"];

export default function Donate() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    unit: "kg",
    location: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Food name is required.";
    if (!form.quantity.trim()) e.quantity = "Quantity is required.";
    else if (Number.isNaN(Number(form.quantity)) || Number(form.quantity) <= 0)
      e.quantity = "Enter a valid positive number.";
    if (!form.location.trim()) e.location = "Location is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      const donation: Donation = {
        id: `don_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: form.name.trim(),
        quantity: Number(form.quantity),
        unit: form.unit,
        location: form.location.trim(),
        timestamp: Date.now(),
        status: "available",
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
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-background flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-card rounded-2xl shadow-xl border border-border p-10 text-center flex flex-col items-center gap-5 animate-fade-in">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h2 className="font-display font-bold text-2xl text-foreground">
            Donation Listed!
          </h2>
          <p className="text-muted-foreground">
            Your food donation has been added to the available listings. Someone
            in need will find it soon. Thank you for your generosity!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full mt-2">
            <button
              type="button"
              onClick={handleAnother}
              className="btn-primary flex-1"
              data-ocid="donate-another"
            >
              Donate More
            </button>
            <button
              type="button"
              onClick={() => router.navigate({ to: "/request" })}
              className="btn-outline flex-1"
            >
              View Listings
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-[calc(100vh-4rem)] py-12 px-4">
      <div className="max-w-[640px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-2">
            Donate Food
          </h1>
          <p className="text-muted-foreground text-lg">
            List surplus food for your community. Every donation makes a
            difference.
          </p>
        </div>

        <div className="bg-card rounded-2xl shadow-md border border-border p-6 sm:p-8">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6"
            noValidate
          >
            {/* Food Name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="food-name"
                className="text-sm font-semibold text-foreground flex items-center gap-2"
              >
                <Package className="w-4 h-4 text-primary" />
                Food Name
              </label>
              <input
                id="food-name"
                type="text"
                placeholder="e.g., Cooked rice, Fresh vegetables, Bread"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                className={`w-full px-4 py-3 rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                  errors.name ? "border-destructive" : "border-border"
                }`}
                data-ocid="donate-food-name"
              />
              {errors.name && (
                <p className="text-destructive text-xs mt-0.5">{errors.name}</p>
              )}
            </div>

            {/* Quantity + Unit */}
            <div className="flex gap-4">
              <div className="flex flex-col gap-1.5 flex-1">
                <label
                  htmlFor="quantity"
                  className="text-sm font-semibold text-foreground flex items-center gap-2"
                >
                  <Scale className="w-4 h-4 text-primary" />
                  Quantity
                </label>
                <input
                  id="quantity"
                  type="number"
                  min="0.1"
                  step="0.1"
                  placeholder="e.g., 5"
                  value={form.quantity}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, quantity: e.target.value }))
                  }
                  className={`w-full px-4 py-3 rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                    errors.quantity ? "border-destructive" : "border-border"
                  }`}
                  data-ocid="donate-quantity"
                />
                {errors.quantity && (
                  <p className="text-destructive text-xs mt-0.5">
                    {errors.quantity}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1.5 w-28">
                <label
                  htmlFor="unit"
                  className="text-sm font-semibold text-foreground"
                >
                  Unit
                </label>
                <select
                  id="unit"
                  value={form.unit}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, unit: e.target.value }))
                  }
                  className="w-full px-3 py-3 rounded-lg bg-input border border-border transition-smooth text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  data-ocid="donate-unit"
                >
                  {UNITS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Location */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="location"
                className="text-sm font-semibold text-foreground flex items-center gap-2"
              >
                <MapPin className="w-4 h-4 text-primary" />
                Pickup Location
              </label>
              <input
                id="location"
                type="text"
                placeholder="e.g., 123 Main Street, Downtown"
                value={form.location}
                onChange={(e) =>
                  setForm((f) => ({ ...f, location: e.target.value }))
                }
                className={`w-full px-4 py-3 rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                  errors.location ? "border-destructive" : "border-border"
                }`}
                data-ocid="donate-location"
              />
              {errors.location && (
                <p className="text-destructive text-xs mt-0.5">
                  {errors.location}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              data-ocid="donate-submit"
            >
              {submitting ? (
                <span className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
              ) : (
                "Submit Donation"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
