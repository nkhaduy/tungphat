import Link from "next/link";

type CataloguePaginationProps = {
  currentPage: number;
  pageCount: number;
};

function pageHref(page: number) {
  return page === 1 ? "/catalogue/" : `/catalogue/page/${page}/`;
}

export function CataloguePagination({
  currentPage,
  pageCount,
}: CataloguePaginationProps) {
  const windowStart = Math.max(2, currentPage - 2);
  const windowEnd = Math.min(pageCount - 1, currentPage + 2);
  const visiblePages = Array.from(
    { length: Math.max(0, windowEnd - windowStart + 1) },
    (_, index) => windowStart + index,
  );

  return (
    <nav aria-label="Các trang mã màu" className="mt-8 border-t border-slate-200 pt-4">
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-2 text-sm font-bold">
        <li>
          <Link
            href={pageHref(1)}
            aria-label="Trang đầu, trang 1"
            className={`flex min-h-12 min-w-12 items-center justify-center border-b-2 px-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 focus-visible:ring-offset-2 ${
              currentPage === 1
                ? "border-forest-900 text-forest-950"
                : "border-transparent text-slate-700 hover:border-forest-700 hover:text-forest-950"
            }`}
          >
            1
          </Link>
        </li>

        {windowStart > 2 ? (
          <li aria-hidden="true" className="px-1 text-slate-500">
            …
          </li>
        ) : null}

        {visiblePages.map((page) => (
          <li key={page}>
            {page === currentPage ? (
              <span
                aria-current="page"
                aria-label={`Trang hiện tại, trang ${page}`}
                className="flex min-h-12 min-w-12 items-center justify-center border-b-2 border-forest-900 px-3 text-forest-950"
              >
                {page}
              </span>
            ) : (
              <Link
                href={pageHref(page)}
                aria-label={
                  page === currentPage - 1
                    ? `Trang trước, trang ${page}`
                    : page === currentPage + 1
                      ? `Trang tiếp, trang ${page}`
                      : `Trang ${page}`
                }
                className="flex min-h-12 min-w-12 items-center justify-center border-b-2 border-transparent px-3 text-slate-700 transition-colors hover:border-forest-700 hover:text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 focus-visible:ring-offset-2"
              >
                {page}
              </Link>
            )}
          </li>
        ))}

        {windowEnd < pageCount - 1 ? (
          <li aria-hidden="true" className="px-1 text-slate-500">
            …
          </li>
        ) : null}

        {pageCount > 1 ? (
          <li>
            {currentPage === pageCount ? (
              <span
                aria-current="page"
                aria-label={`Trang hiện tại, trang ${pageCount}`}
                className="flex min-h-12 min-w-12 items-center justify-center border-b-2 border-forest-900 px-3 text-forest-950"
              >
                {pageCount}
              </span>
            ) : (
              <Link
                href={pageHref(pageCount)}
                aria-label={`Trang cuối, trang ${pageCount}`}
                className="flex min-h-12 min-w-12 items-center justify-center border-b-2 border-transparent px-3 text-slate-700 transition-colors hover:border-forest-700 hover:text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 focus-visible:ring-offset-2"
              >
                {pageCount}
              </Link>
            )}
          </li>
        ) : null}
      </ol>
    </nav>
  );
}
