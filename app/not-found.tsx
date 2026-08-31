import Link from "next/link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="text-xs tracking-[0.18em] text-brass-dark uppercase">Missing</p>
      <h1 className="mt-3 font-serif text-5xl">This page is not in the archive.</h1>
      <p className="mt-4 max-w-xl text-muted">
        The note may have moved, or the link is wrong. Start from research or the thesis database.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/research"
          className="rounded-full bg-navy px-5 py-2.5 text-sm text-cream hover:bg-navy-mid"
        >
          Research
        </Link>
        <Link href="/theses" className="rounded-full border border-navy px-5 py-2.5 text-sm">
          Theses
        </Link>
      </div>
    </Container>
  );
}
