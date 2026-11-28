import React from "react";
import Link from "next/link";
import Icon from "./msIcon";
import Badge from "./badge";
import Image from "next/image";
import { blogPath } from "../lib/site";
import "../app/assets/css/tailwind.css";

export function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function estimateReadTime(html) {
  const wordCount = (html || "")
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.ceil(wordCount / 200))} min read`;
}

export default function BlogCard({ post }) {
  return (
    <article className="group bg-surface-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 ease-out motion-reduce:transition-none flex flex-col border border-border-subtle">
      <div className="relative aspect-[1200/630] overflow-hidden">
        <Image
          height={630}
          width={1200}
          src={post.featuredImage || "/images/blog/01.webp"}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out motion-reduce:transition-none"
          alt={post.title}
          loading="lazy"
        />
        <Badge
          tone="solid"
          dot={false}
          uppercase={false}
          className="absolute top-4 left-4 shadow-sm"
        >
          {post.category || "Blog"}
        </Badge>
      </div>
      <div className="p-space-lg flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-space-sm text-on-surface-variant text-xs mb-space-xs">
            <span className="flex items-center gap-1">
              <Icon name="calendar_today" className="text-[16px]" />
              {formatDate(post.publishedAt || post.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Icon name="schedule" className="text-[16px]" />
              {estimateReadTime(post.content)}
            </span>
          </div>
          <h3 className="text-lg font-bold m-0">
            <Link
              href={blogPath(post)}
              className="text-lg font-bold leading-snug text-navy-surface hover:text-primary transition-colors line-clamp-2"
            >
              {post.title}
            </Link>
          </h3>
        </div>
        <Link
          href={blogPath(post)}
          aria-label={`Read: ${post.title}`}
          className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary-container font-bold mt-space-md"
        >
          Read Now
          <Icon name="arrow_forward" className="text-[16px] transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
