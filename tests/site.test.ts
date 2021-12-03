import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { load } from "cheerio";
import { parse } from "yaml";

const root = "dist";
const read = (file: string) => readFileSync(join(root, file), "utf8");
const page = (path: string) => load(read(join(path, "index.html")));
const files = readdirSync(root, { recursive: true, encoding: "utf8" });
const origin = "https://" + read("CNAME").trim();

test("published site retains custom domain, article listings and feeds", () => {
  assert.equal(origin, "https://natecrafts.com");
  const home = page("/");
  const links = home(".post-title")
    .map((_, a) => a.attribs.href)
    .get();
  assert.ok(links.includes("/posts/build-java-classpath/"));
  assert.deepEqual(
    page("/posts/")(".post-title")
      .map((_, a) => a.attribs.href)
      .get(),
    links,
  );
  const rss = load(read("index.xml"), { xml: true });
  assert.deepEqual(
    rss("item guid")
      .map((_, node) => rss(node).text())
      .get(),
    links.map((link) => origin + link),
  );
  for (const path of ["posts", "tags", "tags/build", "tags/java", "wip"]) {
    assert.ok(read(path + "/index.xml").includes("<channel>"));
  }
});

test("all local page links, assets and heading fragments resolve without a server", () => {
  assert.equal(read("sitemap.xml"), read("sitemap-index.xml"));
  const index = load(read("sitemap.xml"), { xml: true });
  const maps = index("sitemap loc")
    .map((_, element) => new URL(index(element).text()).pathname)
    .get();
  assert.ok(maps.length);
  const sitemap = load(maps.map(read).join(""), { xml: true });
  assert.ok(sitemap("url loc").length >= 10);
  for (const location of sitemap("loc").toArray()) {
    const url = new URL(sitemap(location).text());
    const $ = page(url.pathname);
    assert.equal($("main").length, 1, url.href);
    assert.equal($("head title").length, 1, url.href);
    for (const element of $("a[href],script[src],link[href],img[src]").toArray()) {
      const target = new URL(element.attribs.href ?? element.attribs.src ?? "", url);
      if (target.origin !== origin) continue;
      const path = target.pathname;
      const file = path.endsWith("/") ? path + "index.html" : path;
      assert.ok(existsSync(join(root, file)), url.pathname + " links to " + file);
      if (target.hash && path.endsWith("/")) {
        const id = decodeURIComponent(target.hash.slice(1));
        assert.ok(
          page(path)("[id]")
            .toArray()
            .some((node) => node.attribs.id === id),
          target.href,
        );
      }
    }
  }
});

test("page-one aliases point to the corresponding archive", () => {
  for (const path of ["/", "/posts/", "/tags/build/", "/tags/java/", "/wip/"]) {
    const $ = page(path + "page/1/");
    assert.equal($('link[rel="canonical"]').attr("href"), origin + path);
    assert.ok(
      $('meta[http-equiv="refresh"]')
        .attr("content")
        ?.endsWith("url=" + path),
    );
  }
});

test("Java post retains ToC, filenames and syntax highlighting", () => {
  const $ = page("/posts/build-java-classpath/");
  assert.ok($('#TableOfContents a[href="#compile-classpath"]').length);
  assert.equal($("pre").first().attr("data-filename"), "Main.java");
  assert.ok($('pre[data-language="java"] code span[style*="--shiki-dark"]').length);
  assert.equal($("pre.astro-code").length, $("pre").length);
});

test("drafts and future posts have no published page or listing", () => {
  const output = files
    .filter((file) => /\.(html|xml|js|data)$/.test(file))
    .map(read)
    .join("\n");
  for (const file of readdirSync("content/posts").filter((name) => /\.mdx?$/.test(name))) {
    const source = readFileSync(join("content/posts", file), "utf8");
    const fields = parse(source.split(/^---\s*$/m)[1] ?? "") as {
      title: string;
      date: string;
      draft?: boolean;
    };
    const slug = file.replace(/\.mdx?$/, "");
    if (fields.draft || Date.parse(fields.date) > Date.now()) {
      assert.ok(!output.includes(fields.title), file);
      assert.ok(!files.includes("posts/" + slug + "/index.html"));
    } else {
      assert.equal(page("/posts/" + slug)("h1").text(), fields.title);
    }
  }
});
