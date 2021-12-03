import type { ReactNode } from "react";
import type { Post } from "../types";
import { PostList } from "./PostCard";

export function Home({ posts, children }: { posts: Post[]; children: ReactNode }) {
  return (
    <>
      <div id="intro">
        <article className="home-post">{children}</article>
      </div>
      <div className="section-header">
        <h1 className="main-title">Writing</h1>
        <span className="section-count">{posts.length} posts</span>
      </div>
      <PostList posts={posts} />
    </>
  );
}
