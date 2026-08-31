"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Container } from "@/components/container";
import { classNames } from "@/lib/format";
import { site } from "@/lib/site";

function Mark() {
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy shadow-[0_0_0_4px_rgba(226,182,90,0.22)]">
      <span className="h-2.5 w-2.5 rounded-full bg-gold" />
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-gold/25 bg-cream/85 backdrop-blur-md">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-ink" onClick={() => setOpen(false)}>
          <Mark />
          <span className="font-serif text-[1.15rem] tracking-tight">
            {site.shortName}
            <span className="hidden font-sans text-[0.68rem] font-medium tracking-[0.18em] text-muted uppercase sm:inline">
              {" "}
              Research
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={classNames(
                "text-[0.95rem] transition-colors duration-200",
                isActive(item.href) ? "font-semibold text-ink" : "text-muted hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#newsletter"
            className="hidden rounded-full bg-navy px-4 py-2 text-sm text-gold shadow-[0_8px_20px_-10px_rgba(7,16,24,0.8)] transition-colors duration-200 hover:bg-teal-deep hover:text-cream sm:inline-flex"
          >
            Subscribe
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <span className="flex w-4 flex-col gap-1.5">
              <span className="block h-px bg-ink" />
              <span className="block h-px bg-ink" />
              <span className="block h-px bg-ink" />
            </span>
          </button>
        </div>
      </Container>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-cream lg:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={classNames(
                  "rounded-lg px-3 py-3 text-base",
                  isActive(item.href) ? "bg-paper-2 font-semibold" : "text-muted",
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#newsletter"
              className="rounded-lg px-3 py-3 text-base"
              onClick={() => setOpen(false)}
            >
              Subscribe
            </Link>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
