"use client";

import { useMemo, useState } from "react";
import { formatDate } from "@/lib/format";
import { useComments, type LocalComment } from "@/lib/interactions";
import type { CommentCategory } from "@/lib/types";

const categories: CommentCategory[] = [
  "Challenge the Thesis",
  "Add Evidence",
  "Ask a Question",
  "Alternative View",
];

function CommentCard({
  comment,
  replies,
  onReply,
  onLike,
  onReport,
}: {
  comment: LocalComment;
  replies: LocalComment[];
  onReply: (parentId: string) => void;
  onLike: (id: string) => void;
  onReport: (id: string) => void;
}) {
  return (
    <article className="border-t border-line py-5">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-medium text-ink">{comment.author}</span>
        {comment.isAuthor ? (
          <span className="rounded-full border border-brass/50 px-2 py-0.5 text-[10px] tracking-[0.12em] text-brass-dark uppercase">
            MacroVoid / Author
          </span>
        ) : null}
        <span className="text-muted">{comment.category}</span>
        <span className="text-muted">· {formatDate(comment.createdAt)}</span>
      </div>
      {comment.status === "reported" ? (
        <p className="mt-3 text-sm text-muted">This comment was reported and is hidden in this demo.</p>
      ) : (
        <p className="mt-3 max-w-3xl text-sm leading-relaxed">{comment.body}</p>
      )}
      <div className="mt-3 flex gap-3 text-xs">
        <button type="button" className="text-muted hover:text-ink" onClick={() => onLike(comment.id)}>
          Like · {comment.likes}
        </button>
        <button type="button" className="text-muted hover:text-ink" onClick={() => onReply(comment.id)}>
          Reply
        </button>
        <button type="button" className="text-muted hover:text-ink" onClick={() => onReport(comment.id)}>
          Report
        </button>
      </div>
      {replies.length > 0 ? (
        <div className="mt-4 ml-0 space-y-4 border-l border-line pl-5 sm:ml-4">
          {replies.map((reply) => (
            <CommentCard
              key={reply.id}
              comment={reply}
              replies={[]}
              onReply={onReply}
              onLike={onLike}
              onReport={onReport}
            />
          ))}
        </div>
      ) : null}
    </article>
  );
}

export function CommentSection({ researchId }: { researchId: string }) {
  const { comments, sort, setSort, addComment, likeComment, reportComment } = useComments(researchId);
  const [category, setCategory] = useState<CommentCategory>("Challenge the Thesis");
  const [body, setBody] = useState("");
  const [parentId, setParentId] = useState<string | undefined>();

  const roots = useMemo(
    () => comments.filter((comment) => !comment.parentId),
    [comments],
  );
  const repliesOf = (id: string) => comments.filter((comment) => comment.parentId === id);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!body.trim()) return;
    addComment({ category, body, parentId });
    setBody("");
    setParentId(undefined);
  }

  return (
    <section id="comments" className="scroll-mt-28">
      <h2 className="font-serif text-3xl">Discussion</h2>
      <p className="mt-3 max-w-2xl rounded-xl border border-brass/40 bg-cream px-4 py-3 text-sm">
        Challenge the thesis. Add evidence. Keep it constructive.
      </p>

      <form onSubmit={submit} className="mt-6 space-y-3">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors duration-200 ${
                category === item ? "border-navy bg-navy text-cream" : "border-line text-muted"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        {parentId ? (
          <p className="text-xs text-muted">
            Replying to a comment.{" "}
            <button type="button" className="underline" onClick={() => setParentId(undefined)}>
              Cancel reply
            </button>
          </p>
        ) : null}
        <label className="block">
          <span className="sr-only">Comment</span>
          <textarea
            value={body}
            onChange={(event) => setBody(event.target.value)}
            rows={4}
            className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm outline-none focus:border-brass"
            placeholder="Evidence, a challenge, a question, or another view."
            required
          />
        </label>
        <button
          type="submit"
          className="rounded-full bg-navy px-4 py-2 text-sm text-cream transition-colors duration-200 hover:bg-navy-mid"
        >
          Post comment
        </button>
      </form>

      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-muted">{roots.length} comments</p>
        <label className="text-sm text-muted">
          Sort{" "}
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as "newest" | "relevant")}
            className="rounded-md border border-line bg-cream px-2 py-1 text-ink"
          >
            <option value="newest">Newest</option>
            <option value="relevant">Most relevant</option>
          </select>
        </label>
      </div>

      <div className="mt-2">
        {roots.map((comment) => (
          <CommentCard
            key={comment.id}
            comment={comment}
            replies={repliesOf(comment.id)}
            onReply={setParentId}
            onLike={likeComment}
            onReport={reportComment}
          />
        ))}
      </div>
    </section>
  );
}
