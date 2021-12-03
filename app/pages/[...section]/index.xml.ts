import rss, { type RSSFeedItem } from "@astrojs/rss";
import type { APIContext } from "astro";
import { publishedPosts, tagGroups } from "../../lib/posts";
import type { Post } from "../../types";

function item(post: Post): RSSFeedItem {
  return {
    title: post.title,
    link: `/posts/${post.slug}/`,
    pubDate: new Date(post.date),
    description: post.summary,
  };
}

function feed(section: string | undefined, title: string, items: RSSFeedItem[]) {
  return { params: { section }, props: { title, items } };
}

export async function getStaticPaths() {
  const posts = (await publishedPosts()).map(item);
  const groups = await tagGroups();
  const tags = groups.map(({ tag, posts: tagPosts }) => ({
    tag,
    title: tag[0].toUpperCase() + tag.slice(1),
    link: `/tags/${tag}/`,
    pubDate: new Date(tagPosts[0].date),
    items: tagPosts.map(item),
  }));
  return [
    feed(undefined, "Nhat Nguyen", posts),
    feed("posts", "Posts on Nhat Nguyen", posts),
    feed("wip", "Wips on Nhat Nguyen", []),
    feed(
      "tags",
      "Tags on Nhat Nguyen",
      tags.map(({ title, link, pubDate }) => ({ title, link, pubDate })),
    ),
    ...tags.map(({ tag, title, items }) => feed("tags/" + tag, title + " on Nhat Nguyen", items)),
  ];
}

export function GET({ site, props }: APIContext<{ title: string; items: RSSFeedItem[] }>) {
  return rss({
    site: site!,
    title: props.title,
    description: "Recent content on " + props.title,
    items: props.items,
  });
}
