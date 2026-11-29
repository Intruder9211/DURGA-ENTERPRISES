"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { services } from "@/data/services";
import { company } from "@/data/company";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(services[0].name);
  const [message, setMessage] = useState("");
  const [waLink, setWaLink] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!name.trim() || !message.trim()) {
      setError("Please fill in your name and job details.");
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      setError("Please enter a valid phone number (10 digits, optionally with +91).");
      return;
    }
    setError(null);
    const text = [
      `New Print Enquiry — ${company.name}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Service: ${service}`,
      `Details: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${company.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
    // Only show the fallback link if the popup was blocked, to avoid opening WhatsApp twice.
    // ("noopener" would make window.open always return null, so detach opener manually.)
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    setWaLink(win ? null : url);
    setSent(true);
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FFFFFF] border border-[#E4DED2] p-6 sm:p-8 rounded-2xl shadow-sm space-y-5"
    >
      <div className="border-b border-[#E4DED2] pb-4">
        <h2 className="font-heading text-2xl font-bold text-[#222522]">Send an Enquiry</h2>
        <p className="text-xs text-[#77766F] mt-1">{company.contact.responsePromise}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-name" className="block text-xs font-bold uppercase tracking-wider text-[#343B35] mb-1.5">
            Full Name *
          </label>
          <input
            id="c-name"
            type="text"
            required
            maxLength={80}
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#F4F0E7]/70 border border-[#E4DED2] rounded-xl text-sm focus:outline-none focus:border-[#B77B5B] transition-colors"
          />
        </div>
        <div>
          <label htmlFor="c-phone" className="block text-xs font-bold uppercase tracking-wider text-[#343B35] mb-1.5">
            Phone Number *
          </label>
          <input
            id="c-phone"
            type="tel"
            required
            inputMode="tel"
            pattern="[+]?[0-9\s\-]{10,16}"
            title="10-digit mobile number, optionally with +91"
            maxLength={16}
            placeholder="+91-..."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#F4F0E7]/70 border border-[#E4DED2] rounded-xl text-sm focus:outline-none focus:border-[#B77B5B] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-email" className="block text-xs font-bold uppercase tracking-wider text-[#343B35] mb-1.5">
            Email (Optional)
          </label>
          <input
            id="c-email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#F4F0E7]/70 border border-[#E4DED2] rounded-xl text-sm focus:outline-none focus:border-[#B77B5B] transition-colors"
          />
        </div>
        <div>
          <label htmlFor="c-service" className="block text-xs font-bold uppercase tracking-wider text-[#343B35] mb-1.5">
            Interested Service *
          </label>
          <select
            id="c-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-[#F4F0E7]/70 border border-[#E4DED2] rounded-xl text-sm focus:outline-none focus:border-[#B77B5B] transition-colors"
          >
            {services.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="c-msg" className="block text-xs font-bold uppercase tracking-wider text-[#343B35] mb-1.5">
          Job Details &amp; Quantity *
        </label>
        <textarea
          id="c-msg"
          rows={4}
          required
          minLength={5}
          maxLength={1500}
          placeholder="Size, paper stock, quantity, or delivery deadline..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-[#F4F0E7]/70 border border-[#E4DED2] rounded-xl text-sm focus:outline-none focus:border-[#B77B5B] transition-colors"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#343B35] text-[#F4F0E7] px-7 py-3.5 text-sm font-semibold rounded-xl hover:bg-[#B77B5B] transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>Send via WhatsApp</span>
      </button>

      {error && (
        <p role="alert" className="text-xs font-semibold text-[#B3261E]">
          {error}
        </p>
      )}

      {waLink ? (
        <p className="text-xs text-[#343B35]">
          Your browser blocked the popup.{" "}
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
            Click here to open WhatsApp.
          </a>
        </p>
      ) : (
        sent && (
          <p role="status" className="text-xs text-[#343B35]">
            WhatsApp opened with your enquiry. Just press send there.
          </p>
        )
      )}
    </form>
  );
}
