"use client";

import { useState, type FormEvent } from "react";
import { Eyebrow } from "@/components/eyebrow";

export function Newsletter() {
  const [status, setStatus] = useState(
    "Prototype: this form does not transmit or store your email.",
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      "Thanks for your interest. This demo is not connected to a mailing service; no email was saved.",
    );
  }

  return (
    <section id="brief" className="bg-cream py-[50px]">
      <div className="mx-auto grid w-[min(1280px,calc(100%-96px))] grid-cols-2 items-center gap-[50px] max-[850px]:w-[calc(100%-40px)] max-[600px]:grid-cols-1 max-[600px]:gap-[22px]">
        <div>
          <Eyebrow>The red rock brief</Eyebrow>
          <h2 className="my-3 text-[clamp(34px,4vw,48px)]">A sharper view of Sedona.</h2>
          <p className="text-muted">
            Market context, new guides and local insights. The newsletter is
            planned for launch.
          </p>
        </div>
        <div>
          <form onSubmit={onSubmit} className="flex gap-2 max-[600px]:flex-col">
            <label className="sr-only" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="Your email address"
              autoComplete="email"
              className="min-w-0 flex-1 rounded-[4px] border border-[#c9c7bc] bg-paper px-[13px] py-[13px] text-ink"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-5 rounded-[4px] border border-pine bg-pine px-5 py-[13px] text-[13px] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-pine-soft"
            >
              Get the brief <span aria-hidden="true">↗</span>
            </button>
          </form>
          <p className="mt-3 text-[11px] leading-normal text-muted" aria-live="polite">
            {status}
          </p>
        </div>
      </div>
    </section>
  );
}
