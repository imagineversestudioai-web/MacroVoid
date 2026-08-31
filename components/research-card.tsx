import Link from "next/link";
import { CoverImage } from "@/components/cover-image";
import { categoryTheme } from "@/lib/category";
import { formatDate, readingLabel } from "@/lib/format";
import type { ResearchNote } from "@/lib/types";

export function ResearchCard({ note }: { note: ResearchNote }) {
  const theme = categoryTheme[note.category];

  return (
    <article className="group flex h-full flex-col">
      <Link href={`/research/${note.slug}`} className="flex h-full flex-col">
        <CoverImage
          src={note.image}
          alt=""
          className="aspect-[4/3] rounded-2xl shadow-[0_18px_40px_-24px_rgba(7,16,24,0.55)]"
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        />
        <div className="flex flex-1 flex-col pt-4">
          <p
            className={`w-fit rounded-full px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] uppercase ${theme.soft}`}
          >
            {note.category}
          </p>
          <h3 className="mt-3 font-serif text-[1.4rem] leading-snug text-balance transition-colors duration-200 group-hover:text-teal-deep">
            {note.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{note.excerpt}</p>
          <p className="mt-4 text-xs text-muted">
            {note.author} · {formatDate(note.publishedAt)} · {readingLabel(note.readingTime)}
          </p>
        </div>
      </Link>
    </article>
  );
}
