/**
 * The native vacuum "Cleaning › By area" button (`more-info-vacuum.ts`).
 * Drawn by the state card after the vacuum status control, and by the
 * controls card as `type: clean_areas`, so other chips can share its row.
 */
import { computeDomain } from "../ha/entity";
import { fireEvent } from "../ha/fire-event";
import { runNativeMethod } from "../ha/internals";
import type { HassEntity, HomeAssistant } from "../ha/types";
import { VacuumFeature } from "./native-helpers";
import { supports } from "./state-controls";

/** What the controls card loads for a `clean_areas` item. */
export const CLEAN_AREAS_LOAD = ["vacuum", ["more-info-vacuum"]] as const;

/** A vacuum that can clean by area (the native button is shown). */
export const canCleanAreas = (stateObj: HassEntity | undefined): boolean =>
  Boolean(
    stateObj &&
    computeDomain(stateObj.entity_id) === "vacuum" &&
    supports(stateObj, VacuumFeature.CLEAN_AREA),
  );

/**
 * Opens the native area picker. Its view only exists inside a more-info
 * (`show-child-view`, handled by the popup); elsewhere the native more-info
 * opens instead.
 */
export const openCleanAreas = (
  host: HTMLElement,
  hass: HomeAssistant,
  stateObj: HassEntity,
): void => {
  let unhandled = false;
  const mark = () => {
    unhandled = true;
  };
  window.addEventListener("show-child-view", mark);
  const ran = runNativeMethod(
    host.shadowRoot!,
    "more-info-vacuum",
    "_handleCleanAreas",
    { stateObj, _i18n: { localize: hass.localize } },
  );
  window.removeEventListener("show-child-view", mark);
  if (unhandled || !ran) {
    fireEvent(host, "hass-more-info", { entityId: stateObj.entity_id });
  }
};
