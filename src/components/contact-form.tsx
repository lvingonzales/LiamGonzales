"use client";
import { useState } from "react";
import { Button } from "./buttons";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: new FormData(form),
      });

      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div id="contact-form" className="flex flex-col gap-2.5 scroll-mt-[110px]">
      <div className="flex flex-col justify-center gap-1 px-8">
        <h5 className="text-darkred text-4xl">Contact me</h5>
        <p>
          Inquiries can be made to{" "}
          <a className="underline" href="mailto:lvingonzales15@gmail.com">
            lvingonzales15@gmail.com &gt;
          </a>
        </p>
      </div>

      <form
        action="/api/contact"
        method="POST"
        onSubmit={handleSubmit}
        className="px-8 flex flex-col py-8 gap-2.5"
      >
        <div>
          <input
            type="text"
            aria-label="Name"
            name="name"
            required
            placeholder="Name"
            className="w-full bg-darkred rounded-full text-background text-xs px-4 py-2.5"
          />
        </div>
        <div>
          <input
            type="email"
            aria-label="Email"
            name="email"
            required
            placeholder="Email"
            className="w-full bg-darkred rounded-full text-background text-xs px-4 py-2.5"
          />
        </div>
        <div>
          <input
            type="tel"
            name="phone"
            aria-label="Phone Number"
            placeholder="Phone Number"
            className="w-full bg-darkred rounded-full text-background text-xs px-4 py-2.5"
          />
        </div>
        <div>
          <input
            type="text"
            name="subject"
            aria-label="Subject"
            required
            placeholder="Subject"
            className="w-full bg-darkred rounded-full text-background text-xs px-4 py-2.5"
          />
        </div>
        <div>
          <textarea
            name="message"
            rows={8}
            cols={33}
            required
            className="w-full bg-darkred rounded-[4px] text-background text-xs px-4 py-2.5"
            placeholder="Message..."
          ></textarea>
        </div>

        <div className="hidden" aria-hidden="true">
          <label htmlFor="company_url">Website</label>
          <input
            type="text"
            id="company_url"
            name="company_url"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="flex justify-end items-center gap-4">
          <p role="status" aria-live="polite" className="text-sm">
            {status === "sending" && "Sending..."}
            {status === "sent" && "Thanks, your message was sent."}
            {status === "error" &&
              "Something went wrong, please try again or email me directly."}
          </p>
          <Button type="submit" className="bg-darkred text-background">
            Submit
          </Button>
        </div>
      </form>
    </div>
  );
}
