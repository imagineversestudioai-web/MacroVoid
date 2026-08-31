"use client";

import { useCallback, useEffect, useState } from "react";
import type { CommentCategory, Probabilities, SeedComment } from "@/lib/types";
import { seedComments } from "@/lib/data/comments";

const LIKES = "mv.likes";
const SAVES = "mv.saves";
const COMMENTS = "mv.comments";
const VOTES = "mv.votes";
const COMMENT_LIKES = "mv.commentLikes";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export type LocalComment = SeedComment & { local?: boolean; status?: "visible" | "reported" };

export function useArticleInteractions(researchId: string) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const likes = readJson<Record<string, number>>(LIKES, {});
    const saves = readJson<string[]>(SAVES, []);
    setLiked((likes[researchId] ?? 0) > 0);
    setLikeCount(Math.max(0, likes[researchId] ?? 0) + 12);
    setSaved(saves.includes(researchId));
    setReady(true);
  }, [researchId]);

  const toggleLike = useCallback(() => {
    const likes = readJson<Record<string, number>>(LIKES, {});
    const nextLiked = !liked;
    likes[researchId] = nextLiked ? 1 : 0;
    writeJson(LIKES, likes);
    setLiked(nextLiked);
    setLikeCount((count) => count + (nextLiked ? 1 : -1));
  }, [liked, researchId]);

  const toggleSave = useCallback(() => {
    const saves = readJson<string[]>(SAVES, []);
    const next = saved ? saves.filter((id) => id !== researchId) : [...saves, researchId];
    writeJson(SAVES, next);
    setSaved(!saved);
  }, [researchId, saved]);

  return { liked, saved, likeCount, ready, toggleLike, toggleSave };
}

export function useComments(researchId: string) {
  const [comments, setComments] = useState<LocalComment[]>([]);
  const [sort, setSort] = useState<"newest" | "relevant">("newest");

  useEffect(() => {
    const extras = readJson<Record<string, LocalComment[]>>(COMMENTS, {});
    const likes = readJson<Record<string, number>>(COMMENT_LIKES, {});
    const base = seedComments
      .filter((comment) => comment.researchId === researchId)
      .map((comment) => ({
        ...comment,
        likes: comment.likes + (likes[comment.id] ?? 0),
      }));
    const local = (extras[researchId] ?? []).map((comment) => ({
      ...comment,
      likes: comment.likes + (likes[comment.id] ?? 0),
    }));
    setComments([...base, ...local]);
  }, [researchId]);

  const addComment = useCallback(
    (input: { category: CommentCategory; body: string; parentId?: string }) => {
      const comment: LocalComment = {
        id: `local-${Date.now()}`,
        researchId,
        author: "You",
        category: input.category,
        body: input.body.trim(),
        parentId: input.parentId,
        likes: 0,
        createdAt: new Date().toISOString(),
        local: true,
        status: "visible",
      };
      const extras = readJson<Record<string, LocalComment[]>>(COMMENTS, {});
      extras[researchId] = [...(extras[researchId] ?? []), comment];
      writeJson(COMMENTS, extras);
      setComments((current) => [...current, comment]);
    },
    [researchId],
  );

  const likeComment = useCallback((id: string) => {
    const likes = readJson<Record<string, number>>(COMMENT_LIKES, {});
    likes[id] = (likes[id] ?? 0) + 1;
    writeJson(COMMENT_LIKES, likes);
    setComments((current) =>
      current.map((comment) =>
        comment.id === id ? { ...comment, likes: comment.likes + 1 } : comment,
      ),
    );
  }, []);

  const reportComment = useCallback((id: string) => {
    setComments((current) =>
      current.map((comment) =>
        comment.id === id ? { ...comment, status: "reported" } : comment,
      ),
    );
  }, []);

  const sorted = [...comments].sort((a, b) =>
    sort === "newest"
      ? +new Date(b.createdAt) - +new Date(a.createdAt)
      : b.likes - a.likes || +new Date(b.createdAt) - +new Date(a.createdAt),
  );

  return { comments: sorted, sort, setSort, addComment, likeComment, reportComment };
}

export function useCommunityVotes(thesisId: string, seed: Probabilities) {
  const [votes, setVotes] = useState(seed);
  const [choice, setChoice] = useState<"bull" | "base" | "bear" | null>(null);

  useEffect(() => {
    const stored = readJson<Record<string, { votes: Probabilities; choice: "bull" | "base" | "bear" }>>(
      VOTES,
      {},
    );
    if (stored[thesisId]) {
      setVotes(stored[thesisId].votes);
      setChoice(stored[thesisId].choice);
    } else {
      setVotes(seed);
    }
  }, [seed, thesisId]);

  const vote = useCallback(
    (next: "bull" | "base" | "bear") => {
      const stored = readJson<
        Record<string, { votes: Probabilities; choice: "bull" | "base" | "bear" }>
      >(VOTES, {});
      const current = stored[thesisId]?.votes ?? { ...seed };
      const previous = stored[thesisId]?.choice;
      const tallies = { bull: current.bull, base: current.base, bear: current.bear };
      if (previous) tallies[previous] = Math.max(0, tallies[previous] - 1);
      tallies[next] += 1;
      const total = tallies.bull + tallies.base + tallies.bear || 1;
      const asPct: Probabilities = {
        bull: Math.round((tallies.bull / total) * 100),
        base: Math.round((tallies.base / total) * 100),
        bear: 0,
      };
      asPct.bear = 100 - asPct.bull - asPct.base;
      stored[thesisId] = { votes: asPct, choice: next };
      writeJson(VOTES, stored);
      setVotes(asPct);
      setChoice(next);
    },
    [seed, thesisId],
  );

  return { votes, choice, vote };
}

export async function shareTarget(kind: "copy" | "x" | "linkedin" | "email", url: string, title: string) {
  if (kind === "copy") {
    await navigator.clipboard.writeText(url);
    return "copied";
  }
  const encoded = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const href =
    kind === "x"
      ? `https://twitter.com/intent/tweet?url=${encoded}&text=${text}`
      : kind === "linkedin"
        ? `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`
        : `mailto:?subject=${text}&body=${encoded}`;
  window.open(href, "_blank", "noopener,noreferrer");
  return "opened";
}
