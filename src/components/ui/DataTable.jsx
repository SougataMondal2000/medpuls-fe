"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";

const ITEMS_PER_PAGE = 10;

const pageButton =
  "inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40";

/**
 * The one table used across the app: header with search, rows, pagination.
 *
 * columns: [{ header, align?: "center", render: (row, rowNumber) => node }]
 * getSearchValues: (row) => values the search box matches against
 * replaceBody: shown instead of the table (loading / error states)
 */
export default function DataTable({
  title,
  description,
  columns,
  rows,
  getSearchValues,
  searchPlaceholder = "Search...",
  itemLabel = "records",
  emptyIcon: EmptyIcon,
  emptyDescription,
  toolbar,
  replaceBody,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const query = searchTerm.trim().toLowerCase();
  const filteredRows = useMemo(() => {
    if (!query) return rows;

    return rows.filter((row) =>
      getSearchValues(row).some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query),
      ),
    );
  }, [rows, query, getSearchValues]);

  const totalPages = Math.ceil(filteredRows.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageRows = filteredRows.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const startRecord = filteredRows.length === 0 ? 0 : startIndex + 1;
  const endRecord = Math.min(startIndex + ITEMS_PER_PAGE, filteredRows.length);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Deleting the last row of the last page steps back a page.
  useEffect(() => {
    if (currentPage > Math.max(totalPages, 1)) {
      setCurrentPage(Math.max(totalPages, 1));
    }
  }, [currentPage, totalPages]);

  const align = (column) =>
    column.align === "center" ? "text-center" : "text-left";

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
          <div className="relative w-full lg:w-96">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-10 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {toolbar}
        </div>
      </div>

      {replaceBody || (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/80">
                  {columns.map((column) => (
                    <th
                      key={column.header}
                      className={`px-5 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 ${align(column)}`}
                    >
                      {column.header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {pageRows.length > 0 ? (
                  pageRows.map((row, index) => (
                    <tr
                      key={row._id || startIndex + index}
                      className="transition-colors hover:bg-emerald-50/40"
                    >
                      {columns.map((column) => (
                        <td
                          key={column.header}
                          className={`px-5 py-4 ${align(column)}`}
                        >
                          {column.render(row, startIndex + index + 1)}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={columns.length} className="px-5 py-16 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                        <EmptyIcon size={25} />
                      </div>

                      <h3 className="mt-4 font-bold text-gray-800">
                        No {itemLabel} found
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {searchTerm ? "Try another search term." : emptyDescription}
                      </p>

                      {searchTerm && (
                        <button
                          type="button"
                          onClick={() => setSearchTerm("")}
                          className="mt-4 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                        >
                          Clear search
                        </button>
                      )}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-4 border-t border-gray-100 px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-gray-800">
                {startRecord}-{endRecord}
              </span>{" "}
              of{" "}
              <span className="font-bold text-gray-800">
                {filteredRows.length}
              </span>{" "}
              {itemLabel}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
                disabled={currentPage === 1 || totalPages === 0}
                className={pageButton}
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
                    currentPage === page
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "border border-gray-200 text-gray-600 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.min(page + 1, totalPages))
                }
                disabled={currentPage === totalPages || totalPages === 0}
                className={pageButton}
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
