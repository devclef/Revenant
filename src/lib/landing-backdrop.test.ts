// Feature: 09-demo-polish (B1.5, P1.1, P2.1, OD12 c)
//
// Asserts the OD12 values in landing-backdrop.ts. These are constants only:
// this file does not test the rendered layout. The rendered Ghost and light
// position is not yet set, so it is not asserted here. The stylesheet value for
// the reserved Ghost box is checked in src/components/landing/constants.test.ts.
//
// The horizontal geometry tests at the end check the hero column against the
// Landing_Ghost box at wide widths, using the same rules as the stylesheets.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import {
  LANDING_HERO_MAX_PX,
  PHONE_GHOST_PLACEMENT,
  landingGhostBox,
  landingHeroBox,
  landingHeroGhostGap,
  phoneGhostHeightPx,
  usesPhoneGhostPlacement,
} from "./landing-backdrop";

const GLOBALS_CSS = readFileSync(
  fileURLToPath(new URL("../app/globals.css", import.meta.url)),
  "utf8",
);

describe("landing backdrop phone placement (OD12 c)", () => {
  it("places the Ghost after the calls to action, centred on the light", () => {
    expect(PHONE_GHOST_PLACEMENT.after).toBe("calls-to-action");
    expect(PHONE_GHOST_PLACEMENT.lightCentre).toBe("ghost-centre");
  });

  it("uses the phone placement below 600 px and not at 600 px", () => {
    expect(usesPhoneGhostPlacement(360)).toBe(true);
    expect(usesPhoneGhostPlacement(390)).toBe(true);
    expect(usesPhoneGhostPlacement(599)).toBe(true);
    expect(usesPhoneGhostPlacement(600)).toBe(false);
  });

  it("keeps the Ghost box at most 30% of the viewport height at both Phone_Sizes", () => {
    // 360x640 and 390x844 (Group P).
    expect(phoneGhostHeightPx(640)).toBeLessThanOrEqual(640 * 0.3);
    expect(phoneGhostHeightPx(844)).toBeLessThanOrEqual(844 * 0.3);
  });

  it("caps the Ghost box at 190 px", () => {
    expect(phoneGhostHeightPx(640)).toBe(190);
    expect(phoneGhostHeightPx(844)).toBe(190);
  });

  it("uses 30% of the height when that is smaller than the cap", () => {
    expect(phoneGhostHeightPx(400)).toBeCloseTo(120, 6);
  });
});

describe("landing hero column and Landing_Ghost box (wide widths)", () => {
  it("keeps the Ghost box clear of the hero column at 2560x1440", () => {
    // Frame 560 to 2000, pad 40, so the hero runs 600 to 1304 (704 px).
    // Ghost centre 560 + 0.72 * 1440 = 1596.8, width 560, so the box starts at 1316.8.
    expect(landingHeroBox(2560)).toEqual({ left: 600, right: 1304 });
    const ghost = landingGhostBox(2560, 1440);
    expect(ghost.width).toBeCloseTo(560, 6);
    expect(ghost.left).toBeCloseTo(1316.8, 6);
    expect(landingHeroGhostGap(2560, 1440)).toBeGreaterThanOrEqual(0);
  });

  it("keeps the Ghost box clear of the hero column at 1440x900", () => {
    // Frame 0 to 1440, pad 40, so the hero runs 40 to 680 (640 px).
    // Ghost width min(450, 560) = 450, centre 1036.8, so the box starts at 811.8.
    expect(landingHeroBox(1440)).toEqual({ left: 40, right: 680 });
    const ghost = landingGhostBox(1440, 900);
    expect(ghost.width).toBeCloseTo(450, 6);
    expect(ghost.left).toBeCloseTo(811.8, 6);
    expect(landingHeroGhostGap(1440, 900)).toBeGreaterThanOrEqual(0);
  });

  it("keeps the Ghost in place at 1440x900 and 1280x800", () => {
    // Same placement as before the 1920 px cap: width min(50vh, 560px), centre
    // at 72% of the frame. The cap only changes widths at 1920 px and wider.
    const at1440 = landingGhostBox(1440, 900);
    expect(at1440.left).toBeCloseTo(811.8, 6);
    expect(at1440.width).toBeCloseTo(450, 6);
    // 1280x800: centre 921.6, width 400, box starts at 721.6.
    const at1280 = landingGhostBox(1280, 800);
    expect(at1280.left).toBeCloseTo(721.6, 6);
    expect(at1280.width).toBeCloseTo(400, 6);
  });

  it("does not let the hero reach the Ghost box at 1920 px and wider", () => {
    for (const [w, h] of [
      [1920, 1080],
      [2560, 1440],
    ] as const) {
      expect(landingHeroGhostGap(w, h)).toBeGreaterThanOrEqual(0);
    }
  });

  it("matches the 44rem hero cap at 1920 px in globals.css", () => {
    const wideBlock = GLOBALS_CSS.slice(
      GLOBALS_CSS.indexOf("@media (min-width: 1920px)"),
    );
    expect(wideBlock).toMatch(
      /section\[data-landing-hero\]\s*\{\s*max-width:\s*44rem;/,
    );
    expect(LANDING_HERO_MAX_PX.wide).toBe(44 * 16);
  });
});
