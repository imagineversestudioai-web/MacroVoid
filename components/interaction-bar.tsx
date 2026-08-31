"use client";

import { useState } from "react";
import { shareTarget, useArticleInteractions } from "@/lib/interactions";

export function InteractionBar({
  researchId,
  title,
  slug,
}: {
  researchId: string;
  title: string;
  slug: string;
}) {
  const { liked, saved, likeCount, toggleLike, toggleSave } = useArticleInteractions(researchId);
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const url = typeof window === "undefined" ? `/research/${slug}` : window.location.href;

  async function onShare(kind: "copy" | "x" | "linkedin" | "email") {
    const result = await shareTarget(kind, url, title);
    if (result === "copied") {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 border-y border-line py-3">
      <button
        type="button"
        onClick={toggleLike}
        className={`rounded-full border px-3.5 py-2 text-sm transition-colors duration-200 ${
          liked ? "border-navy bg-navy text-cream" : "border-line hover:border-ink"
        }`}
        aria-pressed={liked}
      >
        Like{likeCount ? ` · ${likeCount}` : ""}
      </button>
      <a
        href="#comments"
        className="rounded-full border border-line px-3.5 py-2 text-sm transition-colors duration-200 hover:border-ink"
      >
        Comment
      </a>
      <button
        type="button"
        onClick={toggleSave}
        className={`rounded-full border px-3.5 py-2 text-sm transition-colors duration-200 ${
          saved ? "border-navy bg-navy text-cream" : "border-line hover:border-ink"
        }`}
        aria-pressed={saved}
      >
        {saved ? "Saved" : "Save"}
      </button>
      <div className="relative">
        <button
          type="button"
          onClick={() => setShareOpen((value) => !value)}
          className="rounded-full border border-line px-3.5 py-2 text-sm transition-colors duration-200 hover:border-ink"
          aria-expanded={shareOpen}
        >
          Share
        </button>
        {shareOpen ? (
          <div className="absolute top-full left-0 z-20 mt-2 w-44 rounded-xl border border-line bg-cream p-2 shadow-sm">
            <button type="button" className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-paper-2" onClick={() => onShare("copy")}>
              {copied ? "Link copied" : "Copy link"}
            </button>
            <button type="button" className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-paper-2" onClick={() => onShare("x")}>
              Share on X
            </button>
            <button type="button" className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-paper-2" onClick={() => onShare("linkedin")}>
              LinkedIn
            </button>
            <button type="button" className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-paper-2" onClick={() => onShare("email")}>
              Email
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
