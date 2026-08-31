"use client";

import { useState } from "react";
import { CoverImage } from "@/components/cover-image";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section
      id="newsletter"
      className="relative scroll-mt-28 overflow-hidden rounded-3xl border border-gold/30 px-6 py-12 text-cream sm:px-10"
    >
      <CoverImage
        src="/images/desk.webp"
        alt=""
        fillParent
        sizes="(min-width: 1120px) 1120px, 100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/88 to-teal-deep/55" />
      <div className="relative z-10">
        <p className="text-xs tracking-[0.16em] text-gold uppercase">Letter</p>
        <h2 className="mt-3 font-serif text-3xl text-balance sm:text-4xl">
          What changed. What matters. What we&apos;re watching.
        </h2>
        <p className="mt-3 max-w-xl text-cream/75">
          Short, when the evidence moves. No daily noise. This demo stores nothing on a server —
          architecture is ready for a later list.
        </p>
        {done ? (
          <p className="mt-6 text-sm text-gold">Noted. In production this would join the letter.</p>
        ) : (
          <form
            className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              if (email.trim()) setDone(true);
            }}
          >
            <label className="sr-only" htmlFor="letter-email">
              Email
            </label>
            <input
              id="letter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email"
              className="h-11 flex-1 rounded-full border border-cream/20 bg-cream/95 px-4 text-sm text-ink outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="h-11 rounded-full bg-gold px-5 text-sm text-navy transition-colors duration-200 hover:bg-cream"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
