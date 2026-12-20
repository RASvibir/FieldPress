import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const syncSrc = readFileSync(new URL("../sync-dispatch.mjs", import.meta.url), "utf8");
const ogSrc = readFileSync(new URL("../dispatch/[id].mjs", import.meta.url), "utf8");

test("sync-dispatch restricts og:image to https and gates server-side dispatches to owner", () => {
  assert.match(syncSrc, /protocol === "https:"/);
  assert.match(syncSrc, /getAuthenticatedAccount/);
  assert.match(syncSrc, /caller\.id !== existing\[0\]\.account_id/);
  assert.doesNotMatch(syncSrc, /err\?\.message/);
});

test("OG page prefers the real dispatch over synced meta and falls back on non-https images", () => {
  assert.match(ogSrc, /dispatchRows\[0\] \|\| metaRows\[0\]/);
  assert.match(ogSrc, /\^https:/);
});
