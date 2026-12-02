"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, LoaderCircle, LocateFixed, MapPin } from "lucide-react";
import { SITE } from "@/site";
import { btnGhost, btnPrimary } from "@/components/Chrome";

// Same list as OUTLET_TYPES in @rms/contracts (the API rejects anything else).
const OUTLET_TYPES = ["Restaurant", "Cafe", "Hotel restaurant", "Bar / pub", "Quick service", "Cloud kitchen", "Food court", "Other"];

const STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir",
  "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

const EMPTY = {
  restaurantName: "",
  outletType: "Restaurant",
  tables: "",
  outlets: "",
  contactName: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  preferredTime: "",
  message: "",
  website: "", // honeypot
};
type Values = typeof EMPTY;
type Key = keyof Values;

const input =
  "mt-1.5 block w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-[15px] text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 aria-[invalid=true]:border-late";

/** Checks the browser can do before sending; the API checks everything again. */
function check(v: Values): Partial<Record<Key, string>> {
  const e: Partial<Record<Key, string>> = {};
  if (v.restaurantName.trim().length < 2) e.restaurantName = "Enter the restaurant name";
  if (v.contactName.trim().length < 2) e.contactName = "Enter your name";
  if (!/^\+?\d{10,15}$/.test(v.phone.replace(/[\s\-()]/g, ""))) e.phone = "Enter a 10-digit mobile number";
  if (v.email.trim() && !/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = "Enter a valid email";
  if (v.city.trim().length < 2) e.city = "Enter the city";
  if (!v.state) e.state = "Choose the state";
  if (v.pincode.trim() && !/^\d{6}$/.test(v.pincode.trim())) e.pincode = "6-digit PIN code";
  for (const k of ["tables", "outlets"] as const) if (v[k] && !(Number(v[k]) >= 1 && Number.isInteger(Number(v[k])))) e[k] = "Enter a number";
  return e;
}

/** "Book a demo": the owner's restaurant and location go to the API, and the super admin calls them back. */
export function DemoForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [point, setPoint] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const set = (k: Key) => (e: { target: { value: string } }) => {
    setV((cur) => ({ ...cur, [k]: e.target.value }));
    if (errors[k]) setErrors((cur) => ({ ...cur, [k]: undefined }));
  };

  function locate() {
    if (!("geolocation" in navigator)) return setLocError("This browser can't share its location. Type the address instead.");
    setLocating(true);
    setLocError(null);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setPoint({ latitude: Number(p.coords.latitude.toFixed(6)), longitude: Number(p.coords.longitude.toFixed(6)) });
        setLocating(false);
      },
      () => {
        setLocError("Couldn't get your location. Allow location access, or just type the address.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 15_000 },
    );
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = check(v);
    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length) {
      document.getElementById(`demo-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`${SITE.apiUrl}/v1/demo-requests`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...v, ...(point ?? {}) }),
      });
      if (res.ok) {
        setDone(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const body = (await res.json().catch(() => null)) as { error?: { details?: { fieldErrors?: Record<string, string[]> } } } | null;
      const fields = body?.error?.details?.fieldErrors;
      if (res.status === 400 && fields && Object.keys(fields).length) {
        setErrors(Object.fromEntries(Object.entries(fields).map(([k, m]) => [k, m[0]])));
        setFormError("Please check the highlighted fields.");
      } else if (res.status === 429) {
        setFormError(`Too many tries from this network. Please wait a while, or email us at ${SITE.email}.`);
      } else {
        setFormError(`Something went wrong. Please try again, or email us at ${SITE.email}.`);
      }
    } catch {
      setFormError(`Couldn't reach us. Check your internet connection and try again, or email ${SITE.email}.`);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="card rounded-3xl p-6 text-center sm:p-10" role="status">
        <CheckCircle2 className="mx-auto size-12 text-fresh" aria-hidden="true" />
        <h2 className="mt-4 font-display text-2xl font-bold">Thanks, we got it</h2>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-muted">
          Our team will call {v.contactName.trim().split(/\s+/)[0]} on {v.phone} within one working day to fix a time for the demo of {v.restaurantName.trim()}.
        </p>
        <a href="/" className={`${btnGhost} mt-6`}>
          Back to home
        </a>
      </div>
    );
  }

  const field = (k: Key, label: string, el: ReactNode, hint?: string) => (
    <div>
      <label htmlFor={`demo-${k}`} className="text-sm font-semibold">
        {label}
      </label>
      {el}
      {errors[k] ? (
        <p id={`demo-${k}-err`} className="mt-1 text-[13px] font-medium text-late">
          {errors[k]}
        </p>
      ) : hint ? (
        <p className="mt-1 text-[13px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
  const props = (k: Key) => ({
    id: `demo-${k}`,
    name: k,
    value: v[k],
    onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `demo-${k}-err` : undefined,
    className: input,
  });

  return (
    <form onSubmit={submit} noValidate className="card space-y-8 rounded-3xl p-5 sm:p-8">
      <fieldset className="space-y-4">
        <legend className="font-display text-lg font-bold">Your restaurant</legend>
        {field("restaurantName", "Restaurant name", <input {...props("restaurantName")} autoComplete="organization" maxLength={80} required />)}
        <div className="grid gap-4 sm:grid-cols-3">
          {field(
            "outletType",
            "Type",
            <select {...props("outletType")}>
              {OUTLET_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>,
          )}
          {field("tables", "Tables", <input {...props("tables")} inputMode="numeric" placeholder="e.g. 15" maxLength={3} />)}
          {field("outlets", "Outlets", <input {...props("outlets")} inputMode="numeric" placeholder="e.g. 1" maxLength={3} />)}
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-display text-lg font-bold">Location</legend>
        {field("address", "Address", <input {...props("address")} autoComplete="street-address" placeholder="Building, street, area" maxLength={300} />)}
        <div className="grid gap-4 sm:grid-cols-3">
          {field("city", "City", <input {...props("city")} autoComplete="address-level2" maxLength={60} required />)}
          {field(
            "state",
            "State",
            <select {...props("state")} autoComplete="address-level1" required>
              <option value="">Choose…</option>
              {STATES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>,
          )}
          {field("pincode", "PIN code", <input {...props("pincode")} autoComplete="postal-code" inputMode="numeric" maxLength={6} />)}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={locate} disabled={locating} className={btnGhost}>
            {locating ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <LocateFixed className="size-4" aria-hidden="true" />}
            {point ? "Update pinned location" : "Pin my current location"}
          </button>
          {point && (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-fresh">
              <MapPin className="size-4" aria-hidden="true" /> Location pinned
            </span>
          )}
          {!point && !locError && <span className="text-[13px] text-muted">Optional. Use it if you are at the restaurant now.</span>}
          {locError && <span className="text-[13px] font-medium text-late">{locError}</span>}
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-display text-lg font-bold">Contact</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          {field("contactName", "Your name", <input {...props("contactName")} autoComplete="name" maxLength={60} required />)}
          {field("phone", "Mobile number", <input {...props("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="98765 43210" maxLength={20} required />, "We'll call or WhatsApp you here.")}
        </div>
        {field("email", "Email", <input {...props("email")} type="email" autoComplete="email" maxLength={120} />)}
        {field("preferredTime", "Best time to call", <input {...props("preferredTime")} placeholder="e.g. Weekdays after 3 pm" maxLength={80} />)}
        {field("message", "Anything we should know", <textarea {...props("message")} rows={3} maxLength={1000} placeholder="Current billing software, floors, rooms, what you'd like to see" />)}
      </fieldset>

      {/* honeypot: hidden from people and screen readers, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="demo-website">Website</label>
        <input id="demo-website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
      </div>

      <div className="space-y-3">
        {formError && (
          <p role="alert" className="rounded-xl bg-late/10 px-4 py-3 text-sm font-medium text-late">
            {formError}
          </p>
        )}
        <button type="submit" disabled={busy} className={`${btnPrimary} w-full sm:w-auto disabled:opacity-60`}>
          {busy && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
          {busy ? "Sending…" : "Request my demo"}
        </button>
        <p className="text-[13px] text-muted">Only the restaurant name, city, state, your name and mobile are needed. We use these details only to contact you about {SITE.name}.</p>
      </div>
    </form>
  );
}
