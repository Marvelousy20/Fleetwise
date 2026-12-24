"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/brand";

const topics = [
  "Fleet planning",
  "Pricing",
  "Enterprise quote",
  "Business requirements",
  "Privacy",
] as const;

type Errors = Partial<Record<"name" | "email" | "company" | "topic" | "message", string>>;

export function ContactForm({ email, endpoint }: { email: string; endpoint: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const businessEmail = String(form.get("email") ?? "").trim();
    const company = String(form.get("company") ?? "").trim();
    const fleetSize = String(form.get("fleetSize") ?? "").trim();
    const topic = String(form.get("topic") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const nextErrors: Errors = {};
    if (!name) nextErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail)) {
      nextErrors.email = "Enter a valid business email.";
    }
    if (!company) nextErrors.company = "Enter your company.";
    if (!topic) nextErrors.topic = "Choose an enquiry topic.";
    if (message.length < 12) nextErrors.message = "Enter a message of at least 12 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    if (endpoint) {
      setStatus("sending");
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email: businessEmail, company, fleetSize, topic, message }),
        });
        if (!response.ok) throw new Error("Request failed");
        setStatus("sent");
        event.currentTarget.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    if (email) {
      const body = [
        `Name: ${name}`,
        `Email: ${businessEmail}`,
        `Company: ${company}`,
        fleetSize ? `Fleet size: ${fleetSize}` : null,
        `Topic: ${topic}`,
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n");
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(`${brand.name} enquiry: ${topic}`)}&body=${encodeURIComponent(body)}`;
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[12px] border border-line bg-white p-6 md:p-8" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <Field id="name" label="Name" error={errors.name} />
        <Field id="email" label="Business email" type="email" error={errors.email} />
        <Field id="company" label="Company" error={errors.company} />
        <Field id="fleetSize" label="Fleet size (optional)" type="number" required={false} />
      </div>
      <label htmlFor="topic" className="mt-4 block text-sm font-medium">
        Enquiry topic
      </label>
      <select
        id="topic"
        name="topic"
        className="mt-2 min-h-11 w-full rounded-[10px] border border-line bg-mineral px-3"
        defaultValue=""
      >
        <option value="" disabled>
          Choose a topic
        </option>
        {topics.map((topic) => (
          <option key={topic} value={topic}>
            {topic}
          </option>
        ))}
      </select>
      {errors.topic ? <p className="mt-1 text-sm text-danger">{errors.topic}</p> : null}
      <label htmlFor="message" className="mt-4 block text-sm font-medium">
        Message
      </label>
      <textarea
        id="message"
        name="message"
        rows={5}
        className="mt-2 w-full rounded-[10px] border border-line bg-mineral px-3 py-2"
      />
      {errors.message ? <p className="mt-1 text-sm text-danger">{errors.message}</p> : null}
      <div className="mt-5">
        <Button type="submit" disabled={status === "sending"}>
          {endpoint ? "Send enquiry" : "Open email enquiry"}
        </Button>
      </div>
      {status === "sent" ? (
        <p className="mt-3 text-sm text-forest" role="status">
          Your enquiry was accepted.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="mt-3 text-sm text-danger" role="alert">
          The enquiry could not be sent. Try again or use the email address on this page.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  error,
  required = true,
}: {
  id: string;
  label: string;
  type?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        className="mt-2 min-h-11 w-full rounded-[10px] border border-line bg-mineral px-3"
      />
      {error ? <p className="mt-1 text-sm text-danger">{error}</p> : null}
    </div>
  );
}
