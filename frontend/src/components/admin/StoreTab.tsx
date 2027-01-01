"use client";

import type { SiteConfig } from "@locallift/backend";
import { cardStyle, inputClass, inputStyle, labelClass } from "./styles";

const ALL_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export function StoreTab({ config, onChange }: { config: SiteConfig; onChange: (next: SiteConfig) => void }) {
  const firstHours = config.hours[0] ?? { days: [...ALL_DAYS], opens: "10:00", closes: "21:00" };

  function setContact(patch: Partial<SiteConfig["contact"]>) {
    onChange({ ...config, contact: { ...config.contact, ...patch } });
  }

  function setLocation(patch: Partial<SiteConfig["location"]>) {
    onChange({ ...config, location: { ...config.location, ...patch } });
  }

  function setHours(patch: Partial<SiteConfig["hours"][number]>) {
    onChange({ ...config, hours: [{ ...firstHours, ...patch }, ...config.hours.slice(1)] });
  }

  function toggleDay(day: (typeof ALL_DAYS)[number]) {
    const exists = firstHours.days.includes(day);
    const nextDays = exists ? firstHours.days.filter((d) => d !== day) : [...firstHours.days, day];
    if (nextDays.length > 0) setHours({ days: nextDays });
  }

  function setSocial(key: string, value: string) {
    const next = { ...config.social };
    if (value.trim()) next[key] = value.trim();
    else delete next[key];
    onChange({ ...config, social: next });
  }

  return (
    <div className="space-y-6">
      <section className="rounded-xl border p-6" style={cardStyle}>
        <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
          Contact Details
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="c-phone" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
              Phone (+91XXXXXXXXXX)
            </label>
            <input id="c-phone" type="tel" value={config.contact.phone} onChange={(e) => setContact({ phone: e.target.value })} className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="c-wa" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
              WhatsApp (91XXXXXXXXXX)
            </label>
            <input id="c-wa" type="tel" value={config.contact.whatsapp} onChange={(e) => setContact({ whatsapp: e.target.value })} className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="c-email" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
              Private Enquiry Email (server-only)
            </label>
            <input id="c-email" type="email" value={config.contact.email} onChange={(e) => setContact({ email: e.target.value })} className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="c-pub-email" className={labelClass} style={{ color: "var(--color-ink-body)" }}>
              Public Email (optional)
            </label>
            <input id="c-pub-email" type="email" value={config.contact.publicEmail ?? ""} onChange={(e) => setContact({ publicEmail: e.target.value || undefined })} className={inputClass} style={inputStyle} />
          </div>
        </div>
      </section>

      <section className="rounded-xl border p-6" style={cardStyle}>
        <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
          Address &amp; Store Hours
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="l-street" className={labelClass} style={{ color: "var(--color-ink-body)" }}>Street Address</label>
            <input id="l-street" type="text" value={config.location.street} onChange={(e) => setLocation({ street: e.target.value })} className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="l-loc" className={labelClass} style={{ color: "var(--color-ink-body)" }}>Locality</label>
            <input id="l-loc" type="text" value={config.location.locality} onChange={(e) => setLocation({ locality: e.target.value })} className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="l-city" className={labelClass} style={{ color: "var(--color-ink-body)" }}>City</label>
            <input id="l-city" type="text" value={config.location.city} onChange={(e) => setLocation({ city: e.target.value })} className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="l-state" className={labelClass} style={{ color: "var(--color-ink-body)" }}>State</label>
            <input id="l-state" type="text" value={config.location.state} onChange={(e) => setLocation({ state: e.target.value })} className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="l-pin" className={labelClass} style={{ color: "var(--color-ink-body)" }}>PIN Code</label>
            <input id="l-pin" type="text" maxLength={6} value={config.location.pin} onChange={(e) => setLocation({ pin: e.target.value })} className={inputClass} style={inputStyle} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="l-landmark" className={labelClass} style={{ color: "var(--color-ink-body)" }}>Landmark</label>
            <input id="l-landmark" type="text" value={config.location.landmark ?? ""} onChange={(e) => setLocation({ landmark: e.target.value || undefined })} className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="l-opens" className={labelClass} style={{ color: "var(--color-ink-body)" }}>Opens</label>
            <input id="l-opens" type="time" value={firstHours.opens} onChange={(e) => setHours({ opens: e.target.value })} className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="l-closes" className={labelClass} style={{ color: "var(--color-ink-body)" }}>Closes</label>
            <input id="l-closes" type="time" value={firstHours.closes} onChange={(e) => setHours({ closes: e.target.value })} className={inputClass} style={inputStyle} />
          </div>
        </div>

        <div className="mt-4">
          <span className={labelClass} style={{ color: "var(--color-ink-body)" }}>Open Days</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {ALL_DAYS.map((day) => {
              const active = firstHours.days.includes(day);
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className="min-h-[44px] rounded-full border px-4 text-xs font-semibold transition-colors"
                  style={
                    active
                      ? { backgroundColor: "var(--color-accent)", borderColor: "var(--color-accent)", color: "#FFFFFF" }
                      : { ...cardStyle, color: "var(--color-primary)" }
                  }
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rounded-xl border p-6" style={cardStyle}>
        <h2 className="font-heading text-2xl font-normal" style={{ color: "var(--color-primary)" }}>
          Social Links
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="s-ig" className={labelClass} style={{ color: "var(--color-ink-body)" }}>Instagram URL</label>
            <input id="s-ig" type="url" value={config.social.instagram ?? ""} onChange={(e) => setSocial("instagram", e.target.value)} className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="s-fb" className={labelClass} style={{ color: "var(--color-ink-body)" }}>Facebook URL</label>
            <input id="s-fb" type="url" value={config.social.facebook ?? ""} onChange={(e) => setSocial("facebook", e.target.value)} className={inputClass} style={inputStyle} />
          </div>
        </div>
      </section>
    </div>
  );
}
