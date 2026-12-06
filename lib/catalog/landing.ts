import type { CatalogSearchEntry, CanonicalCatalogGroup, SupplierId } from "@/lib/catalog/core/types";
import { deriveCatalogueFacets, filterCatalogueEntries, type CatalogueFacetState, type CatalogueFacetOptions } from "@/lib/catalog/facets";
import type { CatalogueUrlState } from "@/lib/catalog/facet-url-state";

export const CATALOGUE_LANDING_PAGE_SIZE = 48;

export type CatalogueLandingSelection = {
  supplier: SupplierId;
  material?: string;
  pattern?: CanonicalCatalogGroup;
};

export type CatalogueFilterSelection = {
  supplier?: SupplierId;
  material?: string;
  pattern?: CanonicalCatalogGroup;
  surface?: string;
  query?: string;
  sort?: "relevance" | "code" | "name";
};

export type CatalogueLandingData = {
  entries: CatalogSearchEntry[];
  totalCount: number;
  initialFacets: CatalogueFacetOptions;
  initialState: CatalogueUrlState;
};

export function buildCatalogueFilterHref(selection: CatalogueFilterSelection): string {
  const params = new URLSearchParams();
  if (selection.supplier) params.set("supplier", selection.supplier);
  if (selection.material) params.set("material", selection.material);
  if (selection.pattern) params.set("pattern", selection.pattern);
  if (selection.surface) params.set("surface", selection.surface);
  if (selection.query?.trim()) params.set("query", selection.query.trim());
  if (selection.sort && selection.sort !== "relevance") params.set("sort", selection.sort);
  const query = params.toString();
  return `/catalogue/${query ? `?${query}` : ""}`;
}

export function buildCatalogueLandingData(
  entries: CatalogSearchEntry[],
  selection: CatalogueLandingSelection,
): CatalogueLandingData {
  const filters: CatalogueFacetState = {
    supplier: [selection.supplier],
    material: selection.material ? [selection.material] : [],
    pattern: selection.pattern ? [selection.pattern] : [],
    surfaceEffect: [],
  };
  const filteredEntries = filterCatalogueEntries(entries, filters);

  return {
    entries: filteredEntries.slice(0, CATALOGUE_LANDING_PAGE_SIZE),
    totalCount: filteredEntries.length,
    initialFacets: deriveCatalogueFacets(entries),
    initialState: { ...filters, query: "", sort: "relevance" },
  };
}
