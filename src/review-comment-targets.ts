import { patchCoordinates } from "@mattbusel/throng-review/coordinates";

/**
 * Turn one file returned by pulls.listFiles into single-line review targets.
 * An omitted or truncated patch only supplies targets for rows actually present.
 */
export function* reviewCommentTargets(file: {
  filename: string;
  patch?: string | null;
}): Generator<{ path: string; line: number; side: "LEFT" | "RIGHT" }> {
  if (!file.patch) return;
  for (const row of patchCoordinates(file.patch)) {
    if (row.type === "removed") {
      yield { path: file.filename, line: row.oldLine, side: "LEFT" };
    } else {
      yield { path: file.filename, line: row.newLine, side: "RIGHT" };
    }
  }
}
