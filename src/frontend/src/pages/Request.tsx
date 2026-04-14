import {
  Inbox,
  MapPin,
  Package,
  Phone,
  Scale,
  ShoppingBag,
  User,
} from "lucide-react";
import { useState } from "react";
import type { Donation } from "../types";
import { getDonations, removeDonation } from "../utils/localStorage";

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

interface RequestFormState {
  requesterName: string;
  requesterLocation: string;
  requesterContact: string;
}

export default function Request() {
  const [donations, setDonations] = useState<Donation[]>(() => getDonations());
  const [forms, setForms] = useState<Record<string, RequestFormState>>({});
  const [formErrors, setFormErrors] = useState<
    Record<string, Record<string, string>>
  >({});
  const [requested, setRequested] = useState<Record<string, boolean>>({});

  function getForm(id: string): RequestFormState {
    return (
      forms[id] ?? {
        requesterName: "",
        requesterLocation: "",
        requesterContact: "",
      }
    );
  }

  function updateForm(
    id: string,
    field: keyof RequestFormState,
    value: string,
  ) {
    setForms((prev) => ({ ...prev, [id]: { ...getForm(id), [field]: value } }));
  }

  function validate(id: string): boolean {
    const f = getForm(id);
    const e: Record<string, string> = {};
    if (!f.requesterName.trim()) e.requesterName = "Name is required.";
    if (!f.requesterLocation.trim())
      e.requesterLocation = "Location is required.";
    if (!f.requesterContact.trim()) e.requesterContact = "Contact is required.";
    setFormErrors((prev) => ({ ...prev, [id]: e }));
    return Object.keys(e).length === 0;
  }

  function handleRequest(id: string) {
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

  return (
    <div className="bg-background min-h-[calc(100vh-4rem)] py-12 px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-2">
            Available Food
          </h1>
          <p className="text-muted-foreground text-lg">
            Browse surplus food listings near you. Request what you need — free
            of charge.
          </p>
        </div>

        {donations.length === 0 ? (
          <div
            className="bg-card rounded-2xl border border-border p-16 flex flex-col items-center gap-4 text-center"
            data-ocid="request-empty"
          >
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <Inbox className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="font-display font-semibold text-xl text-foreground">
              No Listings Yet
            </h3>
            <p className="text-muted-foreground max-w-sm">
              There are no food donations available right now. Check back soon,
              or be the first to donate!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {donations.map((d) => (
              <div
                key={d.id}
                className="bg-card rounded-2xl border border-border shadow-md overflow-hidden animate-fade-in"
                data-ocid={`request-item-${d.id}`}
              >
                {/* Card header */}
                <div className="p-5 border-b border-border flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-semibold text-lg text-foreground truncate">
                      {d.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground mt-1">
                      <span className="flex items-center gap-1">
                        <Scale className="w-3.5 h-3.5" />
                        {d.quantity} {d.unit}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {d.location}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground mt-1 block">
                      {timeAgo(d.timestamp)}
                    </span>
                  </div>
                  <span className="shrink-0 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                    Available
                  </span>
                </div>

                {/* Request form */}
                <div className="p-5 flex flex-col gap-3">
                  <p className="text-sm font-semibold text-foreground mb-1">
                    Request This Food
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Name */}
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor={`name-${d.id}`}
                        className="text-xs font-medium text-foreground"
                      >
                        Your Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                        <input
                          id={`name-${d.id}`}
                          type="text"
                          placeholder="Your name"
                          value={getForm(d.id).requesterName}
                          onChange={(e) =>
                            updateForm(d.id, "requesterName", e.target.value)
                          }
                          className={`w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                            formErrors[d.id]?.requesterName
                              ? "border-destructive"
                              : "border-border"
                          }`}
                          data-ocid={`request-name-${d.id}`}
                        />
                      </div>
                      {formErrors[d.id]?.requesterName && (
                        <p className="text-destructive text-xs">
                          {formErrors[d.id].requesterName}
                        </p>
                      )}
                    </div>
                    {/* Location */}
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor={`location-${d.id}`}
                        className="text-xs font-medium text-foreground"
                      >
                        Your Location
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                        <input
                          id={`location-${d.id}`}
                          type="text"
                          placeholder="Your location"
                          value={getForm(d.id).requesterLocation}
                          onChange={(e) =>
                            updateForm(
                              d.id,
                              "requesterLocation",
                              e.target.value,
                            )
                          }
                          className={`w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                            formErrors[d.id]?.requesterLocation
                              ? "border-destructive"
                              : "border-border"
                          }`}
                          data-ocid={`request-location-${d.id}`}
                        />
                      </div>
                      {formErrors[d.id]?.requesterLocation && (
                        <p className="text-destructive text-xs">
                          {formErrors[d.id].requesterLocation}
                        </p>
                      )}
                    </div>
                    {/* Contact */}
                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor={`contact-${d.id}`}
                        className="text-xs font-medium text-foreground"
                      >
                        Contact Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                        <input
                          id={`contact-${d.id}`}
                          type="text"
                          placeholder="Contact number"
                          value={getForm(d.id).requesterContact}
                          onChange={(e) =>
                            updateForm(d.id, "requesterContact", e.target.value)
                          }
                          className={`w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-input border transition-smooth text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary ${
                            formErrors[d.id]?.requesterContact
                              ? "border-destructive"
                              : "border-border"
                          }`}
                          data-ocid={`request-contact-${d.id}`}
                        />
                      </div>
                      {formErrors[d.id]?.requesterContact && (
                        <p className="text-destructive text-xs">
                          {formErrors[d.id].requesterContact}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRequest(d.id)}
                    disabled={requested[d.id]}
                    className="btn-primary mt-1 flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
                    data-ocid={`request-btn-${d.id}`}
                  >
                    {requested[d.id] ? (
                      <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        Request This Food
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
