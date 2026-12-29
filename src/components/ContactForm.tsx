"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const summary = `Hi Pawparazzi!%0AName: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0APhone: ${encodeURIComponent(phone)}%0AMessage: ${encodeURIComponent(message)}`;
    window.open(
      `${SITE_INFO.whatsappHref}?text=${summary}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-[12px] border border-[#E5E5DC] bg-[#F9F9F1] p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#A3342D]" />
        <h3 className="mt-3 font-heading text-[23px] font-medium text-black">
          Enquiry Ready on WhatsApp!
        </h3>
        <p className="mt-2 font-sans text-[16px] leading-[26px] text-[#86898C]">
          We opened a pre-filled WhatsApp message to our team. You can also call
          us directly at {SITE_INFO.phoneDisplay}.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 rounded-[10px] bg-[#A3342D] px-[32px] py-[14px] font-heading text-[16px] font-medium text-white hover:bg-[#911B13]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="mf-name"
            className="mb-[10px] block font-sans text-[16px] font-normal text-black sm:text-[17px]"
          >
            Name <span className="text-red-600">*</span>
          </label>
          <input
            id="mf-name"
            name="mf-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name "
            className="w-full rounded-[10px] border border-[#EAEAEA] bg-transparent px-[14px] py-[13px] font-sans text-[15px] text-black outline-none placeholder:text-[#86898C] focus:border-[#A3342D]"
          />
        </div>

        <div>
          <label
            htmlFor="mf-email"
            className="mb-[10px] block font-sans text-[16px] font-normal text-black sm:text-[17px]"
          >
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="mf-email"
            name="mf-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email "
            className="w-full rounded-[10px] border border-[#EAEAEA] bg-transparent px-[14px] py-[13px] font-sans text-[15px] text-black outline-none placeholder:text-[#86898C] focus:border-[#A3342D]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="mf-phone"
          className="mb-[10px] block font-sans text-[16px] font-normal text-black sm:text-[17px]"
        >
          Phone <span className="text-red-600">*</span>
        </label>
        <input
          id="mf-phone"
          name="mf-phone"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter your number "
          className="w-full rounded-[10px] border border-[#EAEAEA] bg-transparent px-[14px] py-[13px] font-sans text-[15px] text-black outline-none placeholder:text-[#86898C] focus:border-[#A3342D]"
        />
      </div>

      <div>
        <label
          htmlFor="mf-message"
          className="mb-[10px] block font-sans text-[16px] font-normal text-black sm:text-[17px]"
        >
          Message
        </label>
        <textarea
          id="mf-message"
          name="mf-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Enter your message "
          className="h-[140px] w-full rounded-[10px] border border-[#EAEAEA] bg-transparent px-[14px] py-[13px] font-sans text-[15px] text-black outline-none placeholder:text-[#86898C] focus:border-[#A3342D]"
        />
      </div>

      <label className="flex items-start gap-3 font-sans text-[14px] leading-[20px] text-[#86898C]">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[#A3342D]"
        />
        <span>
          I agree that my submitted data is being collected and stored.
        </span>
      </label>

      <button
        type="submit"
        className="rounded-[10px] bg-[#A3342D] px-[40px] py-[18px] font-heading text-[16px] font-medium leading-[19px] text-white transition-colors hover:bg-[#911B13]"
      >
        Send Message
      </button>
    </form>
  );
}
