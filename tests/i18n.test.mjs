import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./load-typescript.mjs";

const { isLocale, resolveLocale } = await loadTypeScript(
  new URL("../src/lib/i18n.ts", import.meta.url),
);
const { en } = await loadTypeScript(
  new URL("../src/content/locales/en.ts", import.meta.url),
);
const { de } = await loadTypeScript(
  new URL("../src/content/locales/de.ts", import.meta.url),
);
const { getProjects } = await loadTypeScript(
  new URL("../src/content/projects.ts", import.meta.url),
);
const { getArticles, readingTime } = await loadTypeScript(
  new URL("../src/content/writing.ts", import.meta.url),
);
const { getPhotographs } = await loadTypeScript(
  new URL("../src/content/photography.ts", import.meta.url),
);
const { validateContact } = await loadTypeScript(
  new URL("../src/lib/contact.ts", import.meta.url),
);

function assertShapeParity(expected, actual, path = "root") {
  if (typeof expected === "string") {
    assert.equal(typeof actual, "string", `${path} should be a string`);
    assert.ok(actual.trim().length > 0, `${path} should not be empty`);
    return;
  }
  if (Array.isArray(expected)) {
    assert.ok(Array.isArray(actual), `${path} should be an array`);
    assert.equal(
      actual.length,
      expected.length,
      `${path} array length mismatch`,
    );
    expected.forEach((item, index) =>
      assertShapeParity(item, actual[index], `${path}[${index}]`),
    );
    return;
  }
  assert.equal(
    typeof actual,
    "object",
    `${path} should be an object`,
  );
  assert.deepEqual(
    Object.keys(actual).sort(),
    Object.keys(expected).sort(),
    `${path} keys mismatch`,
  );
  for (const key of Object.keys(expected)) {
    assertShapeParity(expected[key], actual[key], `${path}.${key}`);
  }
}

test("locale validation defaults safely to English", () => {
  assert.equal(isLocale("en"), true);
  assert.equal(isLocale("de"), true);
  assert.equal(isLocale("fr"), false);
  assert.equal(resolveLocale("de"), "de");
  assert.equal(resolveLocale(undefined), "en");
  assert.equal(resolveLocale("invalid"), "en");
});

test("German dictionary has complete structural and non-empty parity with English", () => {
  assertShapeParity(en, de);
});

test("projects, articles, and photographs are localized for EN and DE", () => {
  const enProjects = getProjects("en");
  const deProjects = getProjects("de");
  assert.equal(deProjects.length, enProjects.length);
  enProjects.forEach((enProject, index) => {
    const deProject = deProjects[index];
    assert.equal(deProject.slug, enProject.slug);
    assert.ok(deProject.category.length > 0);
    assert.ok(deProject.summary.length > 0);
    assert.ok(deProject.overview.length > 0);
    assert.equal(deProject.features.length, enProject.features.length);
    assert.notEqual(deProject.summary, enProject.summary);
  });

  const enArticles = getArticles("en");
  const deArticles = getArticles("de");
  assert.equal(deArticles.length, enArticles.length);
  enArticles.forEach((enArticle, index) => {
    const deArticle = deArticles[index];
    assert.equal(deArticle.slug, enArticle.slug);
    assert.equal(deArticle.sections.length, enArticle.sections.length);
    assert.notEqual(deArticle.title, enArticle.title);
    assert.match(readingTime(enArticle, "en"), /min read$/);
    assert.match(readingTime(deArticle, "de"), /Min\. Lesezeit$/);
  });

  const enPhotos = getPhotographs("en");
  const dePhotos = getPhotographs("de");
  assert.equal(dePhotos.length, enPhotos.length);
  dePhotos.forEach((photo, index) => {
    assert.ok(photo.alt.length > 15);
    assert.notEqual(photo.alt, enPhotos[index].alt);
  });
});

test("contact validation returns localized German error messages", () => {
  const result = validateContact(
    { name: "", email: "bad", subject: "x", message: "short" },
    "de",
  );
  assert.equal(result.ok, false);
  assert.match(result.errors.name, /Namen/);
  assert.match(result.errors.email, /E-Mail/);
  assert.match(result.errors.subject, /Projekttitel/);
  assert.match(result.errors.message, /Zeichen/);
});
