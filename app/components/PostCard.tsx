import type { CSSProperties } from "react";
import type { Post } from "../types";

export function TagLinks({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <div className="tags">
      {tags.map((tag) => (
        <a key={tag} className="tag" href={`/tags/${tag}/`}>
          #{tag}
        </a>
      ))}
    </div>
  );
}

export function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  return (
    <article
      className="post-card"
      style={{ "--card-index": Math.min(index + 1, 8) } as CSSProperties}
    >
      <div className="post-meta-rail">
        <time className="post-date">{post.date.slice(0, 7)}</time>
        <span className="post-reading-time">{post.minutes} min read</span>
      </div>
      <div className="post-card-body">
        <div className="post-title-row">
          <h3>
            <a className="post-title" href={`/posts/${post.slug}/`}>
              {post.title}
            </a>
          </h3>
          <span className="post-arrow" aria-hidden="true">
            -&gt;
          </span>
        </div>
        <div className="summary">{post.summary}</div>
        <TagLinks tags={post.tags} />
      </div>
    </article>
  );
}

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="post-list">
      {posts.map((post, index) => (
        <PostCard key={post.slug} post={post} index={index} />
      ))}
    </div>
  );
}
