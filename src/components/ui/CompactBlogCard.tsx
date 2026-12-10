"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/types";

interface CompactBlogCardProps {
  post: BlogPost;
  formattedDate: string;
  priority?: boolean;
}

/** Compact blog card whose thumbnail expands to fill the card frame on image hover. */
export function CompactBlogCard({ post, formattedDate, priority = false }: CompactBlogCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      className="card group relative h-full overflow-hidden"
      onPointerLeave={() => setExpanded(false)}
    >
      <Link href={`/blog/${post.slug}`} className="relative flex h-full flex-col justify-between gap-5 p-5">
        <div className="relative z-20 flex flex-col gap-3">
          <p className={`t-pretitle transition-colors duration-300 ${expanded ? "text-white" : ""}`}>
            {post.category}
          </p>
          <h3
            className={`t-h6 text-balance-tight transition-colors duration-300 ${
              expanded ? "text-white" : "group-hover:text-brand"
            }`}
          >
            {post.title}
          </h3>
        </div>

        <div className="flex items-end justify-between gap-4">
          <time
            className={`t-sm relative z-20 transition-colors duration-300 ${expanded ? "text-white" : ""}`}
            dateTime={post.date}
          >
            {formattedDate}
          </time>
          <div className="aspect-[4/3] w-[100px] shrink-0" aria-hidden />
        </div>

        <div
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setExpanded(true);
          }}
          onPointerMove={(e) => {
            if (!expanded && e.pointerType === "mouse") setExpanded(true);
          }}
          className={`absolute z-10 overflow-hidden bg-mist transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            expanded
              ? "bottom-0 right-0 h-full w-full rounded-[7px]"
              : "bottom-5 right-5 h-[75px] w-[100px] rounded-md"
          }`}
        >
          <Image
            src={post.thumbnail}
            alt=""
            fill
            sizes="(max-width: 640px) 90vw, 480px"
            priority={priority}
            className="object-cover"
          />
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/70 via-midnight/45 to-midnight/30 transition-opacity duration-500 motion-reduce:transition-none ${
              expanded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </Link>
    </article>
  );
}

