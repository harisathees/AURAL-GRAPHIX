import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { legalPages } from "@/data/legal";
import { projects } from "@/data/projects";
import { nav } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

// Metadata routes are route handlers; `output: "export"` needs them pinned to build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...nav.map(({ href }) => ({ url: absoluteUrl(href) })),
    ...projects.map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}`),
      lastModified: project.updatedAt,
      images: [project.thumbnail, ...project.gallery].map(absoluteUrl),
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt,
      images: [absoluteUrl(post.thumbnail)],
    })),
    ...legalPages.map((page) => ({
      url: absoluteUrl(`/legal-pages/${page.slug}`),
      lastModified: page.updated,
    })),
  ];
}
