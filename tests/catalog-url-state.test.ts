import { describe, expect, it } from "vitest";
import {
  buildCatalogCollectionSearchParams,
  buildCatalogSearchParams,
  catalogRobotsContent,
  isCatalogFilterStateActive,
  parseCatalogCollectionUrlState,
  parseCatalogUrlState,
} from "@/lib/catalog/url-state";
import { restoreCatalogueUrlState } from "@/lib/catalog/facet-url-state";

describe("catalogue URL state", () => {
  it("restores the public query, type, group and supplier contract", () => {
    expect(
      parseCatalogUrlState(
        new URLSearchParams(
          "query=BT111&type=melamine&group=melamine&pattern=woodgrain&supplier=ba-thanh",
        ),
      ),
    ).toEqual({
      query: "BT111",
      type: "melamine",
      group: "melamine",
      pattern: "woodgrain",
      supplierId: "ba-thanh",
    });
  });

  it("accepts legacy q/category links but serializes only the new contract", () => {
    const legacy = parseCatalogUrlState(
      new URLSearchParams("q=SC020M&category=don-sac"),
    );
    const next = buildCatalogSearchParams(
      new URLSearchParams("q=old&category=old&utm_source=preview"),
      legacy,
    );

    expect(legacy).toEqual({
      query: "SC020M",
      type: "all",
      group: "",
      pattern: "solid",
      supplierId: "",
    });
    expect(next.toString()).toBe(
      "utm_source=preview&query=SC020M&pattern=solid",
    );
  });

  it("marks only meaningful search/filter states as noindex candidates", () => {
    expect(
      isCatalogFilterStateActive({
        query: "",
        type: "all",
        group: "",
        pattern: "",
        supplierId: "",
      }),
    ).toBe(false);
    expect(
      isCatalogFilterStateActive({
        query: "BT111",
        type: "all",
        group: "",
        pattern: "",
        supplierId: "",
      }),
    ).toBe(true);
    expect(
      isCatalogFilterStateActive({
        query: "",
        type: "supplier",
        group: "",
        pattern: "",
        supplierId: "",
      }),
    ).toBe(true);
  });

  it("drops invalid canonical pattern filters", () => {
    expect(
      parseCatalogUrlState(
        new URLSearchParams("group=melamine&pattern=oak-collection"),
      ),
    ).toMatchObject({ group: "melamine", pattern: "" });
  });

  it("restores supplier collection query/group state and removes legacy keys", () => {
    const state = parseCatalogCollectionUrlState(
      new URLSearchParams("q=LE004G&category=laminate"),
      ["melamine", "laminate", "acrylic"],
    );
    const parameters = buildCatalogCollectionSearchParams(
      new URLSearchParams("q=old&category=old&utm_source=preview"),
      state,
    );

    expect(state).toEqual({ query: "LE004G", group: "laminate" });
    expect(parameters.toString()).toBe(
      "utm_source=preview&query=LE004G&group=laminate",
    );
  });

  it("returns noindex only for active catalogue search/filter states", () => {
    expect(catalogRobotsContent(false)).toBeNull();
    expect(catalogRobotsContent(true)).toBe("noindex, follow");
  });

  it("keeps a clean SEO landing filter when the URL has no query state", () => {
    const allowed = {
      supplier: [{ value: "thanh-thuy", count: 342 }],
      material: [{ value: "melamine", count: 120 }],
      pattern: [],
      surfaceEffect: [],
    };
    const fallback = {
      query: "",
      sort: "relevance" as const,
      supplier: ["thanh-thuy" as const],
      material: ["melamine"],
      pattern: [],
      surfaceEffect: [],
    };

    expect(restoreCatalogueUrlState(new URLSearchParams(), allowed, fallback)).toEqual(fallback);
  });

  it("lets supported query filters override the clean landing defaults", () => {
    const allowed = {
      supplier: [{ value: "thanh-thuy", count: 342 }, { value: "ba-thanh", count: 373 }],
      material: [{ value: "melamine", count: 120 }, { value: "acrylic", count: 50 }],
      pattern: [],
      surfaceEffect: [],
    };
    const fallback = {
      query: "",
      sort: "relevance" as const,
      supplier: ["thanh-thuy" as const],
      material: ["melamine"],
      pattern: [],
      surfaceEffect: [],
    };

    expect(restoreCatalogueUrlState(new URLSearchParams("supplier=ba-thanh&material=acrylic"), allowed, fallback)).toEqual({
      ...fallback,
      supplier: ["ba-thanh"],
      material: ["acrylic"],
    });
  });
});
