import { describe, expect, it } from "vitest";
import { wh1Failures } from "../../tools/qa/layout-rules-17.mjs";

// WH1 on the Wait step (GitHub issue #712). The fixtures call wh1Failures, the pure check the walk
// uses on the reading from readWh1Reading. An empty failure list is recorded as PASS and any
// failure as BLOCKER, so verdictOf maps a failure list to the verdict the walk would record.

type Verdict = "BLOCKER" | "PASS";

/** The verdict the walk records for a check: BLOCKER for any failure, PASS for none. */
function verdictOf(failures: unknown[]): Verdict {
  return failures.length > 0 ? "BLOCKER" : "PASS";
}

describe("WH1 on the Wait step", () => {
  it("gives a BLOCKER verdict when an h2 'Wait' at y 187 sits above the step content and the h1 at y 240 does not hold focus", () => {
    const reading = {
      h1Count: 1,
      h1Top: 240,
      activeIsH1: false,
      activeTag: "body",
      activeId: null,
      activeTop: null,
      contentTop: 260,
      h2Before: { text: "Wait", top: 187 },
    };
    const failures = wh1Failures(reading);
    expect(verdictOf(failures)).toBe("BLOCKER");
    expect(failures.every((f) => f.id === "WH1")).toBe(true);
    expect(failures.some((f) => f.message.includes('"Wait" at y 187'))).toBe(true);
  });

  it("gives a PASS verdict for one h1 that holds focus with no h2 above the step content", () => {
    const reading = {
      h1Count: 1,
      h1Top: 240,
      activeIsH1: true,
      activeTag: "h1",
      activeId: null,
      activeTop: 240,
      contentTop: 260,
      h2Before: null,
    };
    expect(verdictOf(wh1Failures(reading))).toBe("PASS");
  });
});
