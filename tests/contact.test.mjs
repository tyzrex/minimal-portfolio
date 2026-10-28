import test from "node:test";
import assert from "node:assert/strict";
import { loadTypeScript } from "./load-typescript.mjs";
const { validateContact, contactEmail, createRateLimiter } = await loadTypeScript(new URL("../src/lib/contact.ts", import.meta.url));

const valid = {
  name: "A visitor",
  email: "visitor@example.com",
  subject: "A small website",
  message: "I need a five-page business website with a contact form.",
};
test("validates and trims an enquiry without changing its message", () => {
  const result = validateContact({ ...valid, name: "  A visitor  " });
  assert.equal(result.ok, true);
  assert.equal(result.value.name, "A visitor");
  assert.equal(result.value.message, valid.message);
});
test("rejects malformed input and invalid email types", () => {
  for (const raw of [
    null,
    [],
    "test",
    { ...valid, email: {} },
    { ...valid, email: "a@b" },
  ])
    assert.equal(validateContact(raw).ok, false);
});
test("rejects oversized messages and header injection", () => {
  for (const raw of [
    { ...valid, message: "x".repeat(5001) },
    { ...valid, subject: "Hello\r\nBcc: victim@example.com" },
    { ...valid, name: "Hi\nThere" },
  ])
    assert.equal(validateContact(raw).ok, false);
});
test("keeps user-supplied markup in plain text and sends replies to the visitor", () => {
  const email = contactEmail(
    { ...valid, message: '<img src="example" />' },
    "owner@example.com",
    "owner@example.com",
  );
  assert.equal(email.replyTo, valid.email);
  assert.equal(email.to, "owner@example.com");
  assert.equal(email.html, undefined);
  assert.ok(email.text.includes('<img src="example" />'));
});
test("rate limit isolates visitors and resets at the window boundary", () => {
  const allow = createRateLimiter(2, 1000);
  assert.equal(allow("first", 0).allowed, true);
  assert.equal(allow("first", 100).allowed, true);
  assert.equal(allow("first", 200).allowed, false);
  assert.equal(allow("second", 200).allowed, true);
  assert.equal(allow("first", 1000).allowed, true);
});
