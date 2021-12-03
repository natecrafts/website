import type { Post } from "../types";
import { TagLinks } from "./PostCard";
export function PostMeta({ post }: { post: Post }) {
  const month = new Date(post.date.slice(0, 7) + "-01").toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <div className="single-post-details">
      <div className="meta-info">
        <div className="date">
          <svg
            className="meta-icon"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 2v4"></path>
            <path d="M16 2v4"></path>
            <rect width="18" height="18" x="3" y="4" rx="2"></rect>
            <path d="M3 10h18"></path>
          </svg>
          <span>{month}</span>
        </div>
        <div className="reading-time">
          <svg
            className="meta-icon"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <span>{post.minutes} min read</span>
        </div>
      </div>
      <TagLinks tags={post.tags} />
    </div>
  );
}
