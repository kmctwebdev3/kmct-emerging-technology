"use client";

import React, { useState } from "react";
import { Animate } from "@/components/animations";
import { Button } from "@/components/reusable/Button";
import { CHARACTER_LIMITS } from "@/lib/constants/limits";

export default function ContactFormCard() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [purpose, setPurpose] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage(null);

    try {
      const formData = new FormData(e.currentTarget);
      const data = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        purpose: purpose.trim(),
        message: message.trim(),
        hp_website: formData.get("hp_website"), // Anti-spam honeypot
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 429) {
          throw new Error(errorData.error || "Too many requests. Please wait a minute before submitting again.");
        }
        throw new Error(errorData.error || "Failed to send message");
      }

      setSubmitStatus("success");
      setName("");
      setEmail("");
      setPhone("");
      setPurpose("");
      setMessage("");
    } catch (error: any) {
      console.error("Contact Form Submission Error:", error);
      setErrorMessage(error?.message || "Failed to send message. Please try again later.");
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Animate as="div" variant="fadeUp" className="h-full">
      <div className="bg-background rounded-3xl p-6 sm:p-8 lg:p-12 shadow-sm border border-primary/50 h-full flex flex-col">
        {submitStatus === "success" ? (
          <div className="flex flex-col items-center justify-center h-full space-y-6 py-12 text-center">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 mb-2">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-dark">Message Sent!</h3>
            <p className="text-muted">Thank you for reaching out. We will get back to you shortly.</p>
            <Button onClick={() => setSubmitStatus("idle")} variant="outline" className="mt-4">
              Send Another Message
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col h-full gap-5">
            {/* Anti-Spam Honeypot Field (Hidden from humans, trapped for bots) */}
            <div className="hidden" aria-hidden="true" style={{ display: "none" }}>
              <label htmlFor="hp_website">Do not fill this field</label>
              <input
                type="text"
                id="hp_website"
                name="hp_website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  maxLength={CHARACTER_LIMITS.TITLE}
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, CHARACTER_LIMITS.TITLE))}
                  className="w-full bg-gray-50 rounded-2xl px-5 sm:px-6 py-3.5 sm:py-4 text-sm text-dark placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 border-none"
                />
                <div className="flex justify-end pr-2 pt-1 text-[11px] text-muted">
                  <span className={name.length >= CHARACTER_LIMITS.TITLE ? "text-red-500 font-semibold" : ""}>
                    {name.length} / {CHARACTER_LIMITS.TITLE}
                  </span>
                </div>
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 rounded-2xl px-5 sm:px-6 py-3.5 sm:py-4 text-sm text-dark placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 border-none"
                />
              </div>
            </div>

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-gray-50 rounded-2xl px-5 sm:px-6 py-3.5 sm:py-4 text-sm text-dark placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 border-none"
            />

            <div>
              <input
                type="text"
                name="purpose"
                placeholder="Purpose / Subject"
                maxLength={CHARACTER_LIMITS.TITLE}
                value={purpose}
                onChange={(e) => setPurpose(e.target.value.slice(0, CHARACTER_LIMITS.TITLE))}
                className="w-full bg-gray-50 rounded-2xl px-5 sm:px-6 py-3.5 sm:py-4 text-sm text-dark placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 border-none"
              />
              <div className="flex justify-end pr-2 pt-1 text-[11px] text-muted">
                <span className={purpose.length >= CHARACTER_LIMITS.TITLE ? "text-red-500 font-semibold" : ""}>
                  {purpose.length} / {CHARACTER_LIMITS.TITLE}
                </span>
              </div>
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Type your message"
                required
                rows={5}
                maxLength={CHARACTER_LIMITS.FAQ_ANSWER}
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, CHARACTER_LIMITS.FAQ_ANSWER))}
                className="w-full bg-gray-50 rounded-3xl px-5 sm:px-6 py-4 sm:py-5 text-sm text-dark placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 border-none resize-none flex-grow"
              ></textarea>
              <div className="flex justify-end pr-2 pt-1 text-[11px] text-muted">
                <span className={message.length >= CHARACTER_LIMITS.FAQ_ANSWER ? "text-red-500 font-semibold" : ""}>
                  {message.length} / {CHARACTER_LIMITS.FAQ_ANSWER}
                </span>
              </div>
            </div>

            {submitStatus === "error" && (
              <p className="text-red-500 text-sm font-medium">{errorMessage || "Failed to send message. Please try again later."}</p>
            )}

            <div className="pt-2">
              <Button
                type="submit"
                className="bg-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-1.5 h-6">
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                ) : (
                  "SEND MESSAGE"
                )}
              </Button>
            </div>
          </form>
        )}
      </div>
    </Animate>
  );
}
