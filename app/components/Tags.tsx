import type { Post } from "../types";

interface Props {
  title: string;
  groups: { tag: string; posts: Post[] }[];
}

export function Tags({ title, groups }: Props) {
  return (
    <>
      <h1 id="all-tags" className="page-title">
        {title}
      </h1>
      <div className="tag-cloud">
        {groups.map(({ tag, posts }) => (
          <a key={tag} className="tag tag-count" href={"#" + tag}>
            <span>#{tag}</span>
            <span className="count">{posts.length}</span>
          </a>
        ))}
      </div>
      <div className="tag-groups">
        {groups.map(({ tag, posts }) => (
          <section key={tag} className="tag-group" id={tag}>
            <div className="tag-group-header">
              <h2 className="tag-group-title">
                <a href={`/tags/${tag}/`}>#{tag}</a>
              </h2>
              <span className="tag-group-count">
                {posts.length} {posts.length === 1 ? "post" : "posts"}
              </span>
            </div>
            <ul className="tag-post-list">
              {posts.map((post) => (
                <li key={post.slug} className="tag-post-item">
                  <time className="tag-post-date">{post.date.slice(0, 7)}</time>
                  <a className="tag-post-link" href={`/posts/${post.slug}/`}>
                    {post.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
