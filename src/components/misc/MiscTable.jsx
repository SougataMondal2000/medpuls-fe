"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Pencil,
  Trash2,
  Loader2,
  X,
  Save,
  AlertCircle,
  Search,
  RefreshCw,
  Layers3,
  CheckCircle2,
  Database,
  AlertTriangle,
  FileEdit,
  ChevronRight,
} from "lucide-react";

import { getMisc, updateMisc, deleteMisc } from "@/app/actions/misc";

/* -----------------------------------------
   EDIT MODAL
----------------------------------------- */

const EditModal = ({ isOpen, onClose, item, onSave }) => {
  const [formData, setFormData] = useState({
    name: "",
    type: "",
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || "",
        type: item.type || "",
      });
      setError("");
    }
  }, [item]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e) => {
      if (e.key === "Escape" && !saving) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, saving, onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Please enter a valid name.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onSave({
        ...formData,
        name: formData.name.trim(),
      });

      onClose();
    } catch (err) {
      setError(err.message || "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen || !item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
              <FileEdit className="h-5 w-5 text-emerald-700" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900">Edit Record</h3>
              <p className="text-xs text-gray-500">
                Update your record information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-50"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Record Name
            </label>

            <input
              autoFocus
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              placeholder="Enter record name"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Record Type
            </label>

            <div className="relative">
              <input
                disabled
                type="text"
                value={formData.type}
                className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 text-sm font-medium text-gray-500 outline-none"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md bg-gray-200 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-gray-500">
                Locked
              </span>
            </div>

            <p className="mt-2 text-xs text-gray-400">
              Record type cannot be changed.
            </p>
          </div>

          {/* Modal Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* -----------------------------------------
   DELETE CONFIRMATION MODAL
----------------------------------------- */

const DeleteModal = ({ isOpen, onClose, onConfirm, deleting, item }) => {
  if (!isOpen || !item) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !deleting) onClose();
      }}
    >
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
          <AlertTriangle className="h-7 w-7 text-red-600" />
        </div>

        <div className="mt-5 text-center">
          <h3 className="text-lg font-bold text-gray-900">
            Delete this record?
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-gray-500">
            Are you sure you want to delete{" "}
            <span className="font-semibold text-gray-800">{item.name}</span>?
            This action cannot be undone.
          </p>
        </div>

        <div className="mt-7 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
          >
            {deleting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

/* -----------------------------------------
   MAIN TABLE COMPONENT
----------------------------------------- */

const MiscTable = ({ type, miscName, initialData = [] }) => {
  const [data, setData] = useState(initialData || []);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [deleteItem, setDeleteItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [hasLoaded, setHasLoaded] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 10;

  const fetchData = async (showLoader = true) => {
    if (showLoader) setLoading(true);
    else setRefreshing(true);

    setError(null);

    try {
      const result = await getMisc(type);

      if (result.error) {
        setError(result.error);
      } else {
        setData(result.data || []);
        setHasLoaded(true);
      }
    } catch (err) {
      setError(err.message || "Failed to fetch records.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!hasLoaded) {
      fetchData(true);
    }
    // Fetch records when the record type changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

  const filteredData = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return data;

    return data.filter(
      (item) =>
        item.name?.toLowerCase().includes(search) ||
        item.type?.toLowerCase().includes(search),
    );
  }, [data, searchTerm]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredData, currentPage]);

  const startRecord =
    filteredData.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;

  const endRecord = Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, type]);

  useEffect(() => {
    if (currentPage > Math.max(totalPages, 1)) {
      setCurrentPage(Math.max(totalPages, 1));
    }
  }, [currentPage, totalPages]);

  const handleEdit = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleSave = async (formData) => {
    const { error } = await updateMisc(selectedItem._id, formData);

    if (error) {
      throw new Error(error);
    }

    setMessage({
      type: "success",
      text: "Record updated successfully.",
    });

    setIsModalOpen(false);
    setSelectedItem(null);

    await fetchData(false);
  };

  const handleDelete = async () => {
    if (!deleteItem) return;

    setDeleting(true);
    setError(null);

    try {
      const { error } = await deleteMisc(deleteItem._id);

      if (error) {
        setMessage({
          type: "error",
          text: error,
        });
      } else {
        setMessage({
          type: "success",
          text: "Record deleted successfully.",
        });

        setDeleteItem(null);
        await fetchData(false);
      }
    } catch (err) {
      setMessage({
        type: "error",
        text: err.message || "Failed to delete record.",
      });
    } finally {
      setDeleting(false);
    }
  };

  /* Initial Loading */
  if (loading && !hasLoaded) {
    return (
      <div className="flex min-h-[450px] flex-col items-center justify-center gap-4 bg-[#f7faf8]">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
        </div>

        <div className="text-center">
          <p className="font-semibold text-gray-800">Loading {miscName}...</p>
          <p className="mt-1 text-sm text-gray-400">
            Please wait while we fetch your records.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-[#f7faf8] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="mx-auto max-w-6xl space-y-7">
          {/* Page Header */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-semibold tracking-wide text-emerald-700">
                  MEDPULS MANAGEMENT
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Manage {miscName}
              </h1>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                View, search, edit, and manage your records in one place.
              </p>
            </div>

            <button
              type="button"
              onClick={() => fetchData(false)}
              disabled={refreshing}
              className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-3 text-sm font-semibold text-emerald-700 shadow-sm transition hover:border-emerald-400 hover:bg-emerald-50 disabled:opacity-60"
            >
              <RefreshCw
                className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh Records
            </button>
          </div>

          {/* Notifications */}
          {(message || error) && (
            <div
              role="alert"
              className={`flex items-start gap-3 rounded-2xl border p-4 ${
                message?.type === "error" || error
                  ? "border-red-200 bg-red-50"
                  : "border-emerald-200 bg-emerald-50"
              }`}
            >
              {message?.type === "error" || error ? (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              )}

              <p
                className={`flex-1 text-sm font-medium ${
                  message?.type === "error" || error
                    ? "text-red-700"
                    : "text-emerald-800"
                }`}
              >
                {error || message?.text}
              </p>

              <button
                type="button"
                onClick={() => {
                  setMessage(null);
                  setError(null);
                }}
                className="rounded-lg p-1 text-gray-400 hover:bg-white"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Stats Card */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                <Database className="h-6 w-6 text-emerald-700" />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Total Records
                </p>
                <p className="mt-1 text-2xl font-bold text-gray-900">
                  {data.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                <Layers3 className="h-6 w-6 text-blue-600" />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                  Displaying
                </p>
                <p className="mt-1 text-2xl font-bold text-gray-900">
                  {filteredData.length}
                </p>
              </div>
            </div>
          </div>

          {/* Table Container */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            {/* Table Toolbar */}
            <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">All Records</h2>
                <p className="mt-1 text-xs text-gray-500">
                  Manage your {miscName.toLowerCase()} database.
                </p>
              </div>

              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search records..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>
            </div>

            {/* Error Retry */}
            {error && (
              <div className="p-6 text-center">
                <button
                  type="button"
                  onClick={() => fetchData(true)}
                  className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Table */}
            {!error && (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="bg-[#f7faf8]">
                      <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-500">
                        Record Name
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-500">
                        Category
                      </th>

                      <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-500">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {paginatedData.map((item, index) => (
                      <tr
                        key={item._id}
                        className="group transition-colors hover:bg-emerald-50/40"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm font-bold text-emerald-700 transition group-hover:bg-emerald-100">
                              {item.name?.charAt(0)?.toUpperCase() || "?"}
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-gray-800">
                                {item.name}
                              </p>

                              <p className="mt-0.5 text-xs text-gray-400">
                                Record{" "}
                                {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            {item.type}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleEdit(item)}
                              title="Edit record"
                              aria-label={`Edit ${item.name}`}
                              className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-100 bg-white text-emerald-700 transition hover:border-emerald-300 hover:bg-emerald-50"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeleteItem(item)}
                              title="Delete record"
                              aria-label={`Delete ${item.name}`}
                              className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-100 bg-white text-red-500 transition hover:border-red-200 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {/* Empty State */}
                    {filteredData.length === 0 && (
                      <tr>
                        <td colSpan={3} className="px-6 py-16 text-center">
                          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100">
                            <Database className="h-7 w-7 text-gray-400" />
                          </div>

                          <h3 className="mt-4 text-base font-bold text-gray-800">
                            {searchTerm
                              ? "No matching records"
                              : "No records found"}
                          </h3>

                          <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
                            {searchTerm
                              ? "Try searching with a different name or category."
                              : `There are currently no ${miscName.toLowerCase()} records available.`}
                          </p>

                          {searchTerm && (
                            <button
                              type="button"
                              onClick={() => setSearchTerm("")}
                              className="mt-4 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                            >
                              Clear Search
                            </button>
                          )}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* Table Footer */}

            {/* Pagination Footer */}
            {!error && filteredData.length > 0 && (
              <div className="flex flex-col gap-4 border-t border-gray-100 bg-gray-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                {/* Record Information */}
                <p className="text-xs text-gray-500">
                  Showing{" "}
                  <span className="font-semibold text-gray-800">
                    {startRecord}-{endRecord}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-gray-800">
                    {filteredData.length}
                  </span>{" "}
                  records
                </p>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {/* Previous */}
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                      disabled={currentPage === 1}
                      className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-white disabled:hover:text-gray-600"
                    >
                      Previous
                    </button>

                    {/* Page Numbers */}
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                      (page) => (
                        <button
                          key={page}
                          type="button"
                          onClick={() => setCurrentPage(page)}
                          className={`flex h-9 min-w-9 items-center justify-center rounded-lg px-3 text-sm font-semibold transition ${
                            currentPage === page
                              ? "bg-emerald-700 text-white shadow-sm"
                              : "border border-gray-200 bg-white text-gray-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                          }`}
                        >
                          {page}
                        </button>
                      ),
                    )}

                    {/* Next */}
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                      }
                      disabled={currentPage === totalPages}
                      className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-white disabled:hover:text-gray-600"
                    >
                      Next
                    </button>
                  </div>
                )}

                <div className="text-center text-xs font-medium text-emerald-700 sm:text-right">
                  Page {currentPage} of {Math.max(totalPages, 1)}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <EditModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedItem(null);
        }}
        item={selectedItem}
        onSave={handleSave}
      />

      {/* Delete Modal */}
      <DeleteModal
        isOpen={!!deleteItem}
        item={deleteItem}
        deleting={deleting}
        onClose={() => {
          if (!deleting) setDeleteItem(null);
        }}
        onConfirm={handleDelete}
      />
    </>
  );
};

export default MiscTable;
