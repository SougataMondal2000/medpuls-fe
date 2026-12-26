"use client";

import React, { useState, useEffect } from "react";
import {
  Pencil,
  Trash2,
  Loader2,
  X,
  Save,
  AlertCircle,
  RefreshCw,
  Layers3,
  CheckCircle2,
  Database,
  AlertTriangle,
  FileEdit,
} from "lucide-react";
import ActionButton from "@/components/ui/ActionButton";
import DataTable from "@/components/ui/DataTable";
import StatCard from "@/components/ui/StatCard";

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

const getSearchValues = (item) => [item.name, item.type];

const MiscTable = ({ type, miscName, initialData = [] }) => {
  const [data, setData] = useState(initialData || []);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [deleteItem, setDeleteItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [hasLoaded, setHasLoaded] = useState(false);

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

  const columns = [
    {
      header: "Record Name",
      render: (item, rowNumber) => (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm font-bold uppercase text-emerald-700">
            {item.name?.charAt(0) || "?"}
          </div>

          <div>
            <p className="font-semibold text-gray-900">{item.name}</p>
            <p className="mt-0.5 text-xs text-gray-400">Record {rowNumber}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Category",
      render: (item) => (
        <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
          <Layers3 size={14} />
          {item.type}
        </span>
      ),
    },
    {
      header: "Actions",
      align: "center",
      render: (item) => (
        <div className="flex items-center justify-center gap-2">
          <ActionButton
            title={`Edit ${item.name}`}
            onClick={() => handleEdit(item)}
            color="blue"
          >
            <Pencil size={16} />
          </ActionButton>

          <ActionButton
            title={`Delete ${item.name}`}
            onClick={() => setDeleteItem(item)}
            color="red"
          >
            <Trash2 size={16} />
          </ActionButton>
        </div>
      ),
    },
  ];

  /* Loading and error states replace the table body */
  let tableState = null;

  if (loading && !hasLoaded) {
    tableState = (
      <div className="flex flex-col items-center justify-center gap-3 py-16">
        <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
        <p className="font-semibold text-gray-800">Loading {miscName}...</p>
      </div>
    );
  } else if (error) {
    tableState = (
      <div className="p-6 text-center">
        <button
          type="button"
          onClick={() => fetchData(true)}
          className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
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

          {/* Statistics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <StatCard
              title="Total Records"
              value={data.length}
              icon={Database}
              description={`All ${miscName.toLowerCase()} records`}
            />
          </div>

          <DataTable
            key={type}
            title="All Records"
            description={`Manage your ${miscName.toLowerCase()} database.`}
            columns={columns}
            rows={data}
            getSearchValues={getSearchValues}
            searchPlaceholder="Search records..."
            itemLabel="records"
            emptyIcon={Database}
            emptyDescription={`There are currently no ${miscName.toLowerCase()} records available.`}
            replaceBody={tableState}
            toolbar={
              <button
                type="button"
                onClick={() => fetchData(false)}
                disabled={refreshing}
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
                />
                Refresh
              </button>
            }
          />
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
