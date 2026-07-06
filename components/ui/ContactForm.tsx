"use client";

import { useState } from "react";
import { CONTACT_FORM_OPTIONS } from "@/content/pages/contact";
import { cn } from "@/lib/cn";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
    window.setTimeout(() => setSent(false), 3000);
  }

  return (
    <form className="contact-form-fields" onSubmit={handleSubmit}>
      <div>
        <label className="form-label" htmlFor="contact-name">
          Full Name
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          className="form-input"
          placeholder="Your full name"
        />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-email">
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          className="form-input"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-organization">
          Organization
        </label>
        <input
          id="contact-organization"
          type="text"
          name="organization"
          className="form-input"
          placeholder="Your organization name"
        />
      </div>
      <div>
        <label className="form-label" htmlFor="contact-service">
          Service / Product
        </label>
        <select
          id="contact-service"
          name="service"
          className="form-select"
          defaultValue=""
        >
          <option value="">Select a service or product</option>
          {CONTACT_FORM_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="form-label" htmlFor="contact-message">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          className="form-textarea"
          placeholder="Describe your requirement, timeline, and any relevant context..."
        />
      </div>
      <button
        type="submit"
        className={cn("btn-primary", "btn-primary--full", sent && "btn-primary--sent")}
      >
        {sent ? "Message Sent ✓" : "Send Message"}
      </button>
      <p className="contact-form-note">
        We respond within 1 business day · Global clients welcome
      </p>
    </form>
  );
}
