import { getCollection, type CollectionEntry } from "astro:content";
import type { Post } from "../types";

export async function publishedEntries() {
  const entries = await getCollection(
    "posts",
    ({ data }) => !data.draft && data.date.getTime() <= Date.now(),
  );
  return entries.toSorted((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function postInfo({ id, data, body = "" }: CollectionEntry<"posts">): Post {
  return {
    slug: id,
    title: data.title,
    summary: data.summary ?? body.trim().slice(0, 160).replace(/\s+/g, " "),
    date: data.date.toISOString(),
    tags: [...new Set(data.tags)],
    minutes: Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 200)),
  };
}

export async function publishedPosts() {
  return (await publishedEntries()).map(postInfo);
}

export async function tagGroups() {
  const posts = await publishedPosts();
  const tags = [...new Set(posts.flatMap((post) => post.tags))].toSorted();
  return tags.map((tag) => ({
    tag,
    posts: posts.filter((post) => post.tags.includes(tag)),
  }));
}
