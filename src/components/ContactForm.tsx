import React, { useState } from "react";
import { buildMailtoLink, CONTACT_ENDPOINT, isValidEmail } from "../lib/contact";

type ContactFormProps = {
  onClose: () => void;
  className?: string;
};

export function ContactForm({ onClose, className }: ContactFormProps): React.ReactElement {
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const EMAIL_ERROR_ID = "contact-email-error";
  const MESSAGE_ERROR_ID = "contact-message-error";
  const FORM_STATUS_ID = "contact-form-status";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!isValidEmail(trimmedEmail)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    if (!trimmedMessage) {
      setStatus("error");
      setError("Please enter a message.");
      return;
    }

    try {
      const payload = { email: trimmedEmail, message: trimmedMessage };
      if (CONTACT_ENDPOINT) {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || `HTTP ${res.status}`);
        }

        setStatus("success");
        setTimeout(() => onClose(), 900);
        return;
      }

      window.location.href = buildMailtoLink(trimmedEmail, trimmedMessage);
      setStatus("success");
      setTimeout(() => onClose(), 900);
    } catch (err: unknown) {
      setStatus("error");
      setError(err instanceof Error ? err.message : String(err));
    }
  }

  return (
    <form
      className={`contact-form ${className ?? ""}`}
      onSubmit={handleSubmit}
      aria-label="Contact form"
    >
      <label className="contact-form-label" htmlFor="contact-email">
        Email
      </label>

      <input
        id="contact-email"
        className="contact-input"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        placeholder="you@domain.com"
        aria-required
        aria-invalid={status === "error" && !isValidEmail(email)}
        aria-describedby={
          status === "error"
            ? error === "Please enter a valid email address."
              ? EMAIL_ERROR_ID
              : FORM_STATUS_ID
            : undefined
        }
      />

      <span id={EMAIL_ERROR_ID} className="sr-only" aria-live="assertive">
        {status === "error" && error === "Please enter a valid email address." ? error : ""}
      </span>

      <label className="contact-form-label" htmlFor="contact-message">
        Message
      </label>

      <textarea
        id="contact-message"
        className="contact-input"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
        placeholder="Hi Austin — I’d like to talk about…"
        rows={5}
        aria-required
        aria-describedby={
          status === "error"
            ? error === "Please enter a message."
              ? MESSAGE_ERROR_ID
              : FORM_STATUS_ID
            : undefined
        }
      />

      <span id={MESSAGE_ERROR_ID} className="sr-only" aria-live="assertive">
        {status === "error" && error === "Please enter a message." ? error : ""}
      </span>

      <div className="contact-form-actions">
        <button type="button" className="contact-button--ghost" onClick={onClose}>
          Cancel
        </button>

        <button className="contact-button" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>

      <div id={FORM_STATUS_ID} className="contact-form-status" aria-live="polite">
        {status === "success" && (
          <span className="contact-success">Thanks — check your inbox.</span>
        )}
        {status === "error" && <span className="contact-error">Error: {error}</span>}
      </div>
    </form>
  );
}
