import { expect, it } from "vitest";
import { reviewCommentTargets } from "../src/index.js";

it("uses new paths and one-based side coordinates across hunks", () => {
  const file = {
    filename: "new.ts",
    previous_filename: "old.ts",
    patch:
      "@@ -2,2 +2,3 @@\n-before\n+after\n+++ counter\n context\n@@ -9 +10 @@\n-last\n\\ No newline at end of file\n+end",
  };
  expect([...reviewCommentTargets(file)]).toEqual([
    { path: "new.ts", line: 2, side: "LEFT" },
    { path: "new.ts", line: 2, side: "RIGHT" },
    { path: "new.ts", line: 3, side: "RIGHT" },
    { path: "new.ts", line: 4, side: "RIGHT" },
    { path: "new.ts", line: 9, side: "LEFT" },
    { path: "new.ts", line: 10, side: "RIGHT" },
  ]);
});

it("does not infer lines for omitted or partial patches", () => {
  expect([...reviewCommentTargets({ filename: "image.png" })]).toEqual([]);
  expect([
    ...reviewCommentTargets({
      filename: "a",
      patch: "@@ -0,0 +1,3 @@\r\n+one\r\n",
    }),
  ]).toEqual([{ path: "a", line: 1, side: "RIGHT" }]);
});
