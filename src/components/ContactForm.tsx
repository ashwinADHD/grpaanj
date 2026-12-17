import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

interface ContactFormProps {
  recipientEmail: string;
}

type Status = "idle" | "submitting" | "sent" | "error";

export default function ContactForm({ recipientEmail }: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const formEndpoint = import.meta.env.PUBLIC_FORM_ENDPOINT as
    string | undefined;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    if (formEndpoint) {
      try {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, phone, email, message }),
        });

        if (!res.ok) {
          throw new Error("Request failed");
        }

        setStatus("sent");
        setFeedback("Your message has been submitted successfully.");
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
        return;
      } catch {
        setStatus("error");
        setFeedback(
          `Message sending failed. Please email us directly at ${recipientEmail}.`,
        );
        return;
      }
    }

    const subject = encodeURIComponent(`Contact Form from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nMobile: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`,
    );
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
    setStatus("sent");
    setFeedback(
      "Opening your email client to send the enquiry. You can also reach us directly at " +
        recipientEmail +
        ".",
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label
          htmlFor="contact-name"
          className="mb-1.5 block text-sm font-medium text-heading"
        >
          Name *
        </label>
        <input
          id="contact-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="placeholder:text-body/60 w-full rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm text-heading focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-phone"
          className="mb-1.5 block text-sm font-medium text-heading"
        >
          Mobile *
        </label>
        <input
          id="contact-phone"
          type="tel"
          required
          pattern="^(?:\(\d{3}\)|\d{3})[- ]?\d{3}[- ]?\d{4,6}$"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="e.g. 98846 24100"
          className="placeholder:text-body/60 w-full rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm text-heading focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="mb-1.5 block text-sm font-medium text-heading"
        >
          Email address *
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="placeholder:text-body/60 w-full rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm text-heading focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-heading"
        >
          Your Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help you?"
          className="placeholder:text-body/60 w-full rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm text-heading focus:border-accent focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>{status === "submitting" ? "Sending..." : "Send"}</span>
      </button>

      {feedback && (
        <div
          role="status"
          className={`rounded-lg px-4 py-3 text-sm font-medium ${
            status === "error"
              ? "bg-red-500/10 text-red-600 dark:text-red-400"
              : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
          }`}
        >
          {feedback}
        </div>
      )}
    </form>
  );
}
