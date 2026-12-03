"use client";

// Feature: 07-judge-journey
//
// Client boundary for the landing backdrop. SceneBackdrop uses hooks and an
// effect, so the server page `/` cannot render it directly. This wrapper is the
// only client module the landing page imports. It renders SceneBackdrop and
// passes its children through, so the server-rendered Landing_Ghost is in the
// server HTML (R9.15). It imports nothing from crypto, the opening flow, the
// API or the database. Soil_Canvas still loads only through the dynamic import
// in SoilCanvasLoader.

import { createElement, type ReactNode } from "react";

import { SceneBackdrop } from "@/components/ceremony/scene/SceneBackdrop";
import { frameLeft, ghostCentreX } from "@/components/ceremony/scene/layout";
import {
  LANDING_GHOST_PHONE_MAX_PX,
  LANDING_WIDE_MIN_PX,
  PHONE_BELOW_PX,
} from "@/components/landing/constants";

/**
 * The landing page's noscript style (R9.4 to R9.7). With scripts disabled the
 * Ghost stands risen and does not rise or bob. The rise and the Idle_Bob run
 * only under `[data-ceremony-motion="full"]` and `prefers-reduced-motion:
 * no-preference` (scene.module.css), so Calm and reduced motion already stop
 * them on the next frame. This rule covers the no-JS case, where that
 * attribute is never set. Constant; no user data.
 */
export const LANDING_NOSCRIPT_STYLE =
  "[data-ghost-rise],[data-ghost-bob]{animation:none}";

export function LandingBackdrop({ children }: { children?: ReactNode }) {
  // `display: contents` keeps SceneBackdrop's two layers in the landing
  // column's layout, while the marker gives the page-level CSS one stable hook
  // for the backdrop. The landing backdrop must span the Scene, not the narrow
  // text column it is rendered through; the Ghost layer is already placed
  // against the viewport by scene.module.css.
  return createElement(
    "div",
    { "data-landing-backdrop": "", style: { display: "contents" } },
    createElement(SceneBackdrop, null, children),
  );
}

/**
 * The OD12 (c) values for the Landing_Ghost and the light below PHONE_BELOW_PX
 * (P1.1, P2.1). These are the intended values only. They are not applied to the
 * page yet: the Ghost and the light are positioned by scene.module.css (the
 * fixed backdrop), and the hero's reserved Ghost box is in
 * src/components/landing/landing.module.css. Neither file is in platform-dev's
 * paths. The Ghost is meant to sit below the calls to action, with the light
 * centred on the Ghost's horizontal centre.
 */
export const PHONE_GHOST_PLACEMENT = {
  /** The Ghost follows the calls to action. */
  after: "calls-to-action",
  /** The Ghost box is at most this share of the viewport height. */
  maxViewportHeightShare: 0.3,
  /** The Ghost box is at most this tall, in CSS pixels. */
  maxHeightPx: LANDING_GHOST_PHONE_MAX_PX,
  /** The light's centre is the Ghost's centre. */
  lightCentre: "ghost-centre",
} as const;

/**
 * The Landing_Ghost box height for a viewport of the given height, below
 * PHONE_BELOW_PX. It is the smaller of 30% of the viewport height and
 * LANDING_GHOST_PHONE_MAX_PX.
 */
export function phoneGhostHeightPx(viewportHeightPx: number): number {
  const share = viewportHeightPx * PHONE_GHOST_PLACEMENT.maxViewportHeightShare;
  return Math.min(share, PHONE_GHOST_PLACEMENT.maxHeightPx);
}

/** True when a viewport of this width uses the phone placement. */
export function usesPhoneGhostPlacement(viewportWidthPx: number): boolean {
  return viewportWidthPx < PHONE_BELOW_PX;
}

/**
 * Horizontal geometry of the landing hero column and the Landing_Ghost box, in
 * CSS pixels at a 16 px root. These repeat the rules in
 * src/components/landing/landing.module.css and scene.module.css. The unit test
 * in this folder checks the repeated values against the stylesheets.
 */
export const LANDING_HERO_MAX_PX = {
  /** `.hero` max-width below LANDING_WIDE_MIN_PX (40rem). */
  base: 640,
  /** `.hero` max-width at LANDING_WIDE_MIN_PX and wider (44rem). */
  wide: 704,
} as const;

/** The Scene side padding: clamp(1rem, 3vw, 2.5rem). */
function scenePadPx(viewportWidthPx: number): number {
  return Math.min(40, Math.max(16, viewportWidthPx * 0.03));
}

/**
 * The Landing_Ghost box's left edge and width. The width is min(50vh, 560px),
 * or min(44vh, 560px) at LANDING_WIDE_MIN_PX and wider. The centre is the
 * shared Ghost centre line from scene/layout.ts.
 */
export function landingGhostBox(
  viewportWidthPx: number,
  viewportHeightPx: number,
): { left: number; width: number } {
  const shareVh = viewportWidthPx >= LANDING_WIDE_MIN_PX ? 0.44 : 0.5;
  const width = Math.min(viewportHeightPx * shareVh, 560);
  return {
    left: ghostCentreX(viewportWidthPx) - width / 2,
    width,
  };
}

/** The hero column's left and right edges, from the Scene frame and pad. */
export function landingHeroBox(viewportWidthPx: number): {
  left: number;
  right: number;
} {
  const maxWidth =
    viewportWidthPx >= LANDING_WIDE_MIN_PX
      ? LANDING_HERO_MAX_PX.wide
      : LANDING_HERO_MAX_PX.base;
  const left = frameLeft(viewportWidthPx) + scenePadPx(viewportWidthPx);
  return { left, right: left + maxWidth };
}

/**
 * Horizontal gap between the hero column's right edge and the Landing_Ghost
 * box's left edge. A negative value means the box overlaps the column.
 */
export function landingHeroGhostGap(
  viewportWidthPx: number,
  viewportHeightPx: number,
): number {
  const ghost = landingGhostBox(viewportWidthPx, viewportHeightPx);
  return ghost.left - landingHeroBox(viewportWidthPx).right;
}
