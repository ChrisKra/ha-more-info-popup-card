import { describe, expect, it } from "vitest";
import { canCleanAreas, CLEAN_AREAS_LOAD } from "../src/controls/clean-areas";
import { CONTROLS_CARD_LOAD, controlsCardLoads } from "../src/controls/loader";
import type { HassEntity } from "../src/ha/types";

const entity = (entity_id: string, supported_features = 0) =>
  ({
    entity_id,
    state: "docked",
    attributes: { supported_features },
  }) as unknown as HassEntity;

describe("canCleanAreas", () => {
  it("a vacuum with CLEAN_AREA", () => {
    expect(canCleanAreas(entity("vacuum.a", 16384))).toBe(true);
  });

  it("not without the feature, another domain, or no entity", () => {
    expect(canCleanAreas(entity("vacuum.a", 4096))).toBe(false);
    expect(canCleanAreas(entity("lawn_mower.a", 16384))).toBe(false);
    expect(canCleanAreas(undefined)).toBe(false);
  });
});

describe("controlsCardLoads", () => {
  it("the chips container only, without a clean_areas item", () => {
    expect(controlsCardLoads([{ type: "select" }, {}])).toEqual([
      CONTROLS_CARD_LOAD,
    ]);
    expect(controlsCardLoads(undefined)).toEqual([CONTROLS_CARD_LOAD]);
  });

  it("adds the native vacuum more-info for a clean_areas item", () => {
    expect(controlsCardLoads([{ type: "clean_areas" }])).toEqual([
      CONTROLS_CARD_LOAD,
      CLEAN_AREAS_LOAD,
    ]);
  });
});
