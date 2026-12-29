"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("Madhapur");
  const [service, setService] = useState("Pet Grooming & Spa");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const summary = `Hi Pawparazzi!%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AEmail: ${encodeURIComponent(email)}%0ALocation: ${encodeURIComponent(location)}%0AService: ${encodeURIComponent(service)}%0AMessage: ${encodeURIComponent(message)}`;
    window.open(`${SITE_INFO.whatsappHref}?text=${summary}`, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-green-600" />
        <h3 className="mt-3 font-heading text-xl font-bold text-black">
          Enquiry Ready on WhatsApp!
        </h3>
        <p className="mt-2 text-sm text-brand-slate">
          We opened a pre-filled WhatsApp message to our team. You can also call
          us directly at {SITE_INFO.phoneDisplay}.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 rounded-full bg-brand-primary px-6 py-2 font-heading text-sm font-semibold text-white hover:bg-brand-hover"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-brand-slate">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Pet parent name"
            className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream-soft/50 px-4 py-3 text-sm text-black outline-none focus:border-brand-primary"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-brand-slate">
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98496 99511"
            className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream-soft/50 px-4 py-3 text-sm text-black outline-none focus:border-brand-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-brand-slate">
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream-soft/50 px-4 py-3 text-sm text-black outline-none focus:border-brand-primary"
          />
        </div>
        <div>
          <label htmlFor="contact-location" className="block text-xs font-semibold uppercase tracking-wider text-brand-slate">
            Preferred Studio
          </label>
          <select
            id="contact-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream-soft/50 px-4 py-3 text-sm text-black outline-none focus:border-brand-primary"
          >
            <option value="Madhapur">Madhapur (Kavuri Hills)</option>
            <option value="Nallagandla">Nallagandla (HUDA Layout)</option>
            <option value="Banjara Hills">Banjara Hills</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-wider text-brand-slate">
          Service Interested In
        </label>
        <select
          id="contact-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream-soft/50 px-4 py-3 text-sm text-black outline-none focus:border-brand-primary"
        >
          <option value="Pet Grooming & Spa">Pet Grooming & Spa</option>
          <option value="Pet Photography">Pet Photography</option>
          <option value="Pet Supplies & Retail">Pet Supplies & Retail</option>
          <option value="General Inquiry">General Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-brand-slate">
          Message / Pet Details *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your pet's breed, age, and preferred date..."
          className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream-soft/50 px-4 py-3 text-sm text-black outline-none focus:border-brand-primary"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
      >
        <Send className="h-4 w-4" />
        Send via WhatsApp
      </button>
    </form>
  );
}
