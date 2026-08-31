import type { MetadataRoute } from "next";
import { researchNotes } from "@/lib/data/research";
import { theses } from "@/lib/data/theses";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/research",
    "/theses",
    "/theses/tracker",
    "/theses/cemetery",
    "/data",
    "/methodology",
    "/about",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date("2026-09-01"),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const notes = researchNotes.map((note) => ({
    url: `${site.url}/research/${note.slug}`,
    lastModified: new Date(note.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const thesisRoutes = theses.map((thesis) => ({
    url: `${site.url}/theses/${thesis.slug}`,
    lastModified: new Date(thesis.updates[thesis.updates.length - 1]?.date ?? "2026-09-01"),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...notes, ...thesisRoutes];
}
