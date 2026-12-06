"use client";

import { useEffect, useRef, useState } from "react";
import { Breadcrumbs, type Breadcrumb } from "@/components/ui/Breadcrumbs";
import { CatalogueResultsExplorer } from "@/components/catalog/shared/CatalogueResultsExplorer";
import type { CatalogSearchEntry } from "@/lib/catalog/core/types";
import type { CatalogueFacetOptions } from "@/lib/catalog/facets";
import type { CatalogueUrlState } from "@/lib/catalog/facet-url-state";

type Props = {
  entries: CatalogSearchEntry[];
  totalCount: number;
  initialFacets: CatalogueFacetOptions;
  initialState?: CatalogueUrlState;
  initialResultCount?: number;
  title?: string;
  breadcrumbs?: Breadcrumb[];
};

export function SupplierCatalogSearch({ entries, totalCount, initialFacets, initialState, initialResultCount, title = "Mã màu", breadcrumbs = [{ label: "Trang chủ", href: "/" }, { label: "Mã màu" }] }: Props) {
  const [isCatalogueRoot, setIsCatalogueRoot] = useState(title === "Mã màu");
  const originalDocumentTitle = useRef("");
  const rootBreadcrumbs: Breadcrumb[] = [{ label: "Trang chủ", href: "/" }, { label: "Mã màu" }];
  useEffect(() => {
    if (!originalDocumentTitle.current) originalDocumentTitle.current = document.title;
    document.title = isCatalogueRoot && title !== "Mã màu"
      ? "Mã màu vật liệu | Tùng Phát"
      : originalDocumentTitle.current;
  }, [isCatalogueRoot, title]);
  return (
    <section aria-labelledby="supplier-search-title">
      <h2 id="supplier-search-title" className="sr-only">Tìm mã màu</h2>
      <div className="catalogue-material-hero relative left-1/2 isolate flex min-h-[270px] w-screen -translate-x-1/2 overflow-hidden bg-forest-950 sm:min-h-[340px] lg:min-h-[400px]">
        <picture className="absolute inset-0 block h-full w-full">
          <source
            type="image/avif"
            srcSet="/images/material-color-hero-780.avif 780w, /images/material-color-hero-1170.avif 1170w, /images/material-color-hero-1440.avif 1440w, /images/material-color-hero-1916.avif 1916w"
            sizes="100vw"
          />
          <img
            src="/images/material-color-hero.webp"
            alt="Các tấm ván MDF phủ bề mặt với nhiều màu và vân gỗ"
            width="1916"
            height="821"
            sizes="100vw"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="catalogue-material-hero-image absolute inset-0 h-full w-full object-cover"
          />
        </picture>
        <div
          className="catalogue-material-hero-shade absolute inset-0 z-10"
          aria-hidden="true"
        />
        <div className="container-shell relative z-20 flex w-full items-center pb-10 pt-[calc(3.25rem+var(--site-header-height))] sm:pb-12 sm:pt-[calc(3.75rem+var(--site-header-height))] lg:pb-14 lg:pt-[calc(4.25rem+var(--site-header-height))]">
          <div>
            <Breadcrumbs
              compact
              tone="onDark"
              className="catalogue-hero-breadcrumb mb-3 sm:mb-4"
              items={isCatalogueRoot ? rootBreadcrumbs : breadcrumbs}
            />
            <h1 className={`${isCatalogueRoot ? "whitespace-nowrap" : "text-balance"} text-[clamp(2.7rem,8vw,4.75rem)] font-extrabold leading-none tracking-[-.05em] text-[#fffdf8] [text-shadow:0_2px_18px_rgba(0,0,0,.22)]`}>
              {isCatalogueRoot ? "Mã màu" : title}
            </h1>
          </div>
        </div>
      </div>

      <CatalogueResultsExplorer entries={entries} totalCount={totalCount} initialFacets={initialFacets} initialState={initialState} initialResultCount={initialResultCount} onCataloguePathChange={setIsCatalogueRoot} />
    </section>
  );
}
