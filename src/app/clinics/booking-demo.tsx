"use client";

import { useMemo, useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Demo options. Edit here to tailor the demo to a clinic type. */
const TREATMENTS = ["Consultation", "Teeth cleaning", "Root canal", "Skin consultation", "Physiotherapy session"];
const TIME_SLOTS = ["10:00 AM", "11:30 AM", "4:30 PM", "6:00 PM", "7:30 PM"];
const DAYS_AHEAD = 6;
const MAX_NAME_LENGTH = 40;
const DEMO_SOURCE = `${new URL(SITE_CONFIG.company.siteUrl).host}/clinics`;

interface BookingDemoProps {
  clinicName: string;
}

const DAY_MS = 86_400_000;
const valueFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: SITE_CONFIG.company.timezone, year: "numeric", month: "2-digit", day: "2-digit",
});
const labelFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: SITE_CONFIG.company.timezone, weekday: "short", day: "numeric", month: "short",
});

/** Next N days in the clinic's time zone, so server and browser render the same dates. */
function upcomingDays(count: number): { value: string; label: string }[] {
  const now = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now + (i + 1) * DAY_MS);
    return { value: valueFormat.format(d), label: labelFormat.format(d) };
  });
}

/**
 * Interactive demo of the patient booking flow. The "Book on WhatsApp" button opens a
 * pre-filled WhatsApp chat. In the demo it goes to RYX Tech's number; on a real clinic
 * site it goes to the clinic's own number.
 */
export function BookingDemo({ clinicName }: BookingDemoProps) {
  const days = useMemo(() => upcomingDays(DAYS_AHEAD), []);
  const [treatment, setTreatment] = useState(TREATMENTS[0]);
  const [day, setDay] = useState(days[0].value);
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [name, setName] = useState("");

  const dayLabel = days.find((d) => d.value === day)?.label ?? day;
  const patient = name.trim() || "Patient";
  const body =
    `Hi ${clinicName}, I'd like to book an appointment.\n` +
    `Name: ${patient}\nTreatment: ${treatment}\nDate: ${dayLabel}\nTime: ${slot}`;
  const message = `${body}\n\n(Demo booking from ${DEMO_SOURCE})`;
  const whatsappHref = `${SITE_CONFIG.company.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Booking form */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-neutral-400 mb-2">
          Live demo
        </p>
        <h3 className="text-xl font-bold text-black mb-6">Book at {clinicName}</h3>

        <label htmlFor="demo-name" className="block text-sm font-semibold text-black mb-2">
          Your name
        </label>
        <input
          id="demo-name"
          value={name}
          maxLength={MAX_NAME_LENGTH}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Priya"
          className="w-full border border-neutral-200 rounded-xl px-4 py-3 text-sm mb-6 text-black focus:outline-none focus:border-black"
        />

        <fieldset className="mb-6">
          <legend className="text-sm font-semibold text-black mb-2">Treatment</legend>
          <div className="flex flex-wrap gap-2">
            {TREATMENTS.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={treatment === t}
                onClick={() => setTreatment(t)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm border transition-colors",
                  treatment === t
                    ? "bg-black text-white border-black"
                    : "border-neutral-200 text-neutral-700 hover:border-neutral-400",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mb-6">
          <legend className="text-sm font-semibold text-black mb-2">Date</legend>
          <div className="flex flex-wrap gap-2">
            {days.map((d) => (
              <button
                key={d.value}
                type="button"
                aria-pressed={day === d.value}
                onClick={() => setDay(d.value)}
                className={cn(
                  "px-3 py-2 rounded-xl text-sm border transition-colors",
                  day === d.value
                    ? "bg-black text-white border-black"
                    : "border-neutral-200 text-neutral-700 hover:border-neutral-400",
                )}
              >
                {d.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mb-8">
          <legend className="text-sm font-semibold text-black mb-2">Time</legend>
          <div className="flex flex-wrap gap-2">
            {TIME_SLOTS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={slot === s}
                onClick={() => setSlot(s)}
                className={cn(
                  "px-3 py-2 rounded-xl text-sm border transition-colors",
                  slot === s
                    ? "bg-black text-white border-black"
                    : "border-neutral-200 text-neutral-700 hover:border-neutral-400",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center bg-[#25D366] text-black font-semibold px-6 py-4 rounded-full text-sm hover:brightness-95 transition"
        >
          Book on WhatsApp
        </a>
        <p className="text-xs text-neutral-500 mt-3 text-center">
          Demo: this opens WhatsApp with a message to RYX Tech. On your site, it goes to your clinic.
        </p>
      </div>

      {/* What the clinic receives */}
      <section className="bg-[#0b141a] rounded-2xl p-6 sm:p-8 text-sm" aria-label="Preview of the WhatsApp conversation">
        <p className="text-xs font-semibold tracking-widest uppercase text-white/60 mb-4">
          What happens on WhatsApp
        </p>
        <div className="space-y-3">
          <div className="ml-auto max-w-[85%] bg-[#005c4b] text-white rounded-xl rounded-tr-none px-4 py-3 whitespace-pre-line">
            {body}
          </div>
          <div className="max-w-[85%] bg-[#202c33] text-white rounded-xl rounded-tl-none px-4 py-3">
            Thank you, {patient}! Your {treatment.toLowerCase()} at {clinicName} is confirmed for{" "}
            {dayLabel}, {slot}. Reply 1 to reschedule.
          </div>
          <div className="max-w-[85%] bg-[#202c33] text-white rounded-xl rounded-tl-none px-4 py-3">
            Reminder: your appointment at {clinicName} is tomorrow at {slot}. See you soon!
          </div>
        </div>
        <p className="text-xs text-white/60 mt-6">
          Illustration. Automatic confirmations and reminders are part of the Automation plan.
        </p>
      </section>
    </div>
  );
}
