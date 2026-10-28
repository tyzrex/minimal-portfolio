import test from "node:test";
import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import { loadTypeScript } from "./load-typescript.mjs";
const { projects } = await loadTypeScript(new URL("../src/content/projects.ts", import.meta.url));
const { articles } = await loadTypeScript(new URL("../src/content/writing.ts", import.meta.url));
const { photographs } = await loadTypeScript(new URL("../src/content/photography.ts", import.meta.url));

test("project routes are unique and every local preview exists", async () => {
  assert.equal(
    new Set(projects.map((project) => project.slug)).size,
    projects.length,
  );
  for (const project of projects) {
    assert.ok(
      project.live || project.source,
      `${project.slug} needs a destination`,
    );
    for (const destination of [project.live, project.source].filter(Boolean))
      assert.equal(new URL(destination).protocol, "https:");
    for (const image of project.images)
      await access(new URL(`../public${image}`, import.meta.url));
  }
});
test("writing routes are unique and contain readable article sections", () => {
  assert.equal(
    new Set(articles.map((article) => article.slug)).size,
    articles.length,
  );
  for (const article of articles)
    assert.ok(
      article.sections.length &&
        article.sections.every((section) => section.paragraphs.length),
    );
});
test("the fallback photo collection is available without a provider", async () => {
  assert.ok(photographs.length >= 8);
  for (const photograph of photographs) {
    await access(new URL(`../public${photograph.url}`, import.meta.url));
    assert.ok(photograph.alt.length > 15);
  }
});
