import type { ReactNode } from "react";
import type { Post } from "../types";
import { PostMeta } from "./PostMeta";

interface Heading {
  depth: number;
  slug: string;
  text: string;
}

function Contents({ headings }: { headings: Heading[] }) {
  const sections: (Heading & { children: Heading[] })[] = [];
  for (const heading of headings) {
    if (heading.depth === 3 && sections.length)
      sections[sections.length - 1].children.push(heading);
    else sections.push({ ...heading, children: [] });
  }
  return (
    <aside className="post-toc">
      <nav id="TableOfContents" aria-label="Table of contents">
        <ul>
          {sections.map((section) => (
            <li key={section.slug}>
              <a href={"#" + section.slug}>{section.text}</a>
              {section.children.length > 0 && (
                <ul>
                  {section.children.map((child) => (
                    <li key={child.slug}>
                      <a href={"#" + child.slug}>{child.text}</a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

interface Props {
  post: Post;
  headings: Heading[];
  children: ReactNode;
}

export function Article({ post, headings, children }: Props) {
  return (
    <>
      <h1 className="page-title">{post.title}</h1>
      <PostMeta post={post} />
      <div className={headings.length ? "post-layout has-toc" : "post-layout"}>
        <article className="post">
          <div className="post-content">{children}</div>
        </article>
        {headings.length > 0 && <Contents headings={headings} />}
      </div>
    </>
  );
}
