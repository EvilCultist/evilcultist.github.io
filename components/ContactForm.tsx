"use client";

import { useState } from "react";
import { site } from "@/data/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "Portfolio contact");
    const message = String(data.get("message") ?? "");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label className="field">
          <span>Name</span>
          <input name="name" autoComplete="name" required placeholder="Your name" />
        </label>
        <label className="field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label className="field">
        <span>Subject</span>
        <input name="subject" placeholder="What are you reaching out about?" />
      </label>

      <label className="field">
        <span>Message</span>
        <textarea
          name="message"
          rows={7}
          required
          placeholder="Tell me about the project, role, or idea."
        />
      </label>

      <div className="form-footer">
        <button className="button button--primary" type="submit">
          Open in email app <span aria-hidden="true">↗</span>
        </button>
        <p className="form-note">
          This opens your mail client with the message prefilled. No data is sent
          to a server.
        </p>
      </div>

      {sent ? (
        <p className="form-status" role="status">
          Your email app should be opening now. If it does not, write to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      ) : null}
    </form>
  );
}
