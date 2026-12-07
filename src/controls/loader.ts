import { isDefined, whenDefined } from "../ha/internals";
import { CLEAN_AREAS_LOAD } from "./clean-areas";

/**
 * Native more-info controls are lazy chunks. `importMoreInfoControl(domain)`
 * (public card helper) imports the domain's more-info control, which
 * registers its building blocks (state header, state controls, select menu,
 * chips container…). It returns nothing, so wait for the tags themselves.
 */
export const ensureMoreInfoElements = async (
  domain: string,
  tags: string[],
): Promise<boolean> => {
  if (tags.every(isDefined)) return true;
  try {
    const helpers = await window.loadCardHelpers?.();
    helpers?.importMoreInfoControl?.(domain);
  } catch (err) {
    console.warn("[more-info-popup-card] Could not load", domain, err);
  }
  const results = await Promise.all(tags.map((tag) => whenDefined(tag, 8000)));
  return results.every(Boolean);
};

/** The chips container and select menu of the controls card (light chunk). */
export const CONTROLS_CARD_LOAD = [
  "light",
  ["ha-more-info-control-select-container", "ha-control-select-menu"],
] as const;

/**
 * What a controls card draws with: the chips container and select menu, and
 * the native vacuum more-info for a `clean_areas` item (its area picker).
 */
export const controlsCardLoads = (
  controls: readonly { type?: string }[] | undefined,
): (readonly [string, readonly string[]])[] => [
  CONTROLS_CARD_LOAD,
  ...(Array.isArray(controls) &&
  controls.some((item) => item?.type === "clean_areas")
    ? [CLEAN_AREAS_LOAD]
    : []),
];
