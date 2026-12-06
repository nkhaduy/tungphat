import { SupplierCatalogSearch } from "@/components/catalog/shared/SupplierCatalogSearch";
import { PageContainer } from "@/components/ui/PageContainer";
import type { CatalogSearchEntry } from "@/lib/catalog/core/types";
import type { CatalogueFacetOptions } from "@/lib/catalog/facets";
import type { CatalogueUrlState } from "@/lib/catalog/facet-url-state";
import type { Breadcrumb } from "@/components/ui/Breadcrumbs";

export function CatalogueSearchSection({
  entries,
  totalCount,
  initialFacets,
  initialState,
  initialResultCount,
  title,
  breadcrumbs,
}: {
  entries: CatalogSearchEntry[];
  totalCount: number;
  initialFacets: CatalogueFacetOptions;
  initialState?: CatalogueUrlState;
  initialResultCount?: number;
  title?: string;
  breadcrumbs?: Breadcrumb[];
}) {
  return (
    <section id="tra-cuu-catalogue" className="catalogue-page scroll-mt-28 overflow-clip border-b border-slate-200 bg-white pb-6 sm:pb-8 lg:pb-10">
      <PageContainer className="relative">
        <SupplierCatalogSearch
          entries={entries}
          totalCount={totalCount}
          initialFacets={initialFacets}
          initialState={initialState}
          initialResultCount={initialResultCount}
          title={title}
          breadcrumbs={breadcrumbs}
        />
      </PageContainer>
    </section>
  );
}
