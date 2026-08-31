import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/page-intro";
import { getAllUpdates } from "@/lib/data/theses";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Probability tracker",
  description:
    "A dated log of every material MacroVoid probability change: previous view, new view, and the reason.",
};

export default function TrackerPage() {
  const updates = getAllUpdates();

  return (
    <Container>
      <PageIntro
        eyebrow="History"
        title="Probability tracker"
        lede="The official record of how views moved. Community votes do not appear here."
      />
      <div className="overflow-x-auto rounded-2xl border border-line bg-cream">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-line text-xs tracking-[0.12em] text-muted uppercase">
            <tr>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Thesis</th>
              <th className="px-4 py-3 font-medium">Base was</th>
              <th className="px-4 py-3 font-medium">Base now</th>
              <th className="px-4 py-3 font-medium">Reason</th>
            </tr>
          </thead>
          <tbody>
            {updates.map((update) => (
              <tr key={`${update.thesisId}-${update.date}`} className="border-b border-line/70 align-top">
                <td className="px-4 py-4 font-mono text-xs whitespace-nowrap">
                  {formatDate(update.date)}
                </td>
                <td className="px-4 py-4">
                  <Link href={`/theses/${update.thesisSlug}`} className="hover:underline">
                    {update.thesisTitle}
                  </Link>
                  <p className="mt-1 text-xs text-muted">{update.status}</p>
                </td>
                <td className="px-4 py-4 font-mono">{update.previous.base}%</td>
                <td className="px-4 py-4 font-mono">{update.next.base}%</td>
                <td className="px-4 py-4 text-muted">{update.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Container>
  );
}
