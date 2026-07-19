"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { INTEREST_OPTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function ContactForm({ className }: { className?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!res.ok) {
        throw new Error(payload?.error || "Failed to send inquiry.");
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or email us directly."
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-xl border border-border bg-card p-8 text-center shadow-[var(--shadow-premium)] sm:p-10",
          className
        )}
        role="status"
      >
        <p className="font-heading text-xl font-bold text-navy">Thank you</p>
        <p className="mt-2 text-sm text-slate">
          Your inquiry has been received. A member of our client partnerships
          team will respond within one business day.
        </p>
        <Button
          type="button"
          variant="outline-dark"
          className="mt-6"
          onClick={() => setSubmitted(false)}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-premium)] sm:p-8",
        className
      )}
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" name="name" required autoComplete="name" placeholder="Your full name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 80 0000 0000"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder="Organization (optional)"
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="interest">Business Interest</Label>
          <select
            id="interest"
            name="interest"
            required
            className="flex h-11 w-full rounded-lg border border-border bg-white px-4 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal/30 focus-visible:border-royal"
            defaultValue=""
          >
            <option value="" disabled>
              Select an interest
            </option>
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            required
            placeholder="Tell us about your objectives and how we can help."
            rows={5}
          />
        </div>
      </div>
      {error ? (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      <Button type="submit" variant="secondary" size="lg" className="mt-6 w-full sm:w-auto" disabled={loading}>
        {loading ? "Sending…" : "Send Inquiry"}
      </Button>
      <p className="mt-3 text-xs text-slate-light">
        By submitting, you agree to be contacted regarding your inquiry. We never
        share your information with third parties.
      </p>
    </form>
  );
}
