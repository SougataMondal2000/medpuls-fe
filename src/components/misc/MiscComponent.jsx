"use client";

import React, { useState, useRef } from "react";
import {
  Download,
  Plus,
  Upload,
  Trash2,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  Layers3,
  ClipboardList,
  ArrowUpRight,
  X,
} from "lucide-react";
import { BeatLoader } from "react-spinners";
import { addMisc, uploadMiscExcel } from "@/app/actions/misc";

const MiscComponent = ({ miscType, sampleFile, miscName }) => {
  const [names, setNames] = useState([""]);
  const [excelFile, setExcelFile] = useState(null);
  const [message, setMessage] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isExcelLoading, setIsExcelLoading] = useState(false);

  const fileInputRef = useRef(null);

  const handleNameChange = (index, value) => {
    const updatedNames = [...names];
    updatedNames[index] = value;
    setNames(updatedNames);
  };

  const addNameField = () => {
    setNames([...names, ""]);
  };

  const removeNameField = (index) => {
    setNames(names.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validNames = names.map((name) => name.trim()).filter(Boolean);

    if (validNames.length === 0) {
      setMessage({
        type: "error",
        text: "Please enter at least one record before submitting.",
      });
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
      const items = validNames.map((name) => ({
        name,
        type: miscType,
      }));

      const { error } = await addMisc(items);

      if (error) {
        setMessage({ type: "error", text: error });
      } else {
        setMessage({
          type: "success",
          text:
            validNames.length === 1
              ? "Record added successfully!"
              : `${validNames.length} records added successfully!`,
        });

        setNames([""]);
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Something went wrong while adding records.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleExcelSubmit = async (e) => {
    e.preventDefault();

    if (!excelFile) return;

    setIsExcelLoading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("file", excelFile);

      const { data, error } = await uploadMiscExcel(formData);

      if (error) {
        setMessage({ type: "error", text: error });
      } else {
        setMessage({
          type: "success",
          text: data?.message || "Excel data uploaded successfully!",
        });

        setExcelFile(null);

        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Something went wrong while uploading the Excel file.",
      });
    } finally {
      setIsExcelLoading(false);
    }
  };

  const validateFile = (file) => {
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (extension === "xlsx" || extension === "xls") {
      setExcelFile(file);
      setMessage(null);
    } else {
      setMessage({
        type: "error",
        text: "Please upload only Excel files (.xlsx or .xls).",
      });
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    validateFile(e.dataTransfer.files[0]);
  };

  const handleFileSelect = (e) => {
    validateFile(e.target.files[0]);
  };

  const handleDownloadSample = () => {
    const link = document.createElement("a");
    link.href = sampleFile;
    link.download = sampleFile.split("/").pop() || "sample.xlsx";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const inputClasses = `
    w-full rounded-xl border border-gray-200 bg-gray-50
    px-4 py-3 text-sm text-gray-800
    placeholder:text-gray-400
    outline-none transition-all duration-200
    focus:border-emerald-500 focus:bg-white
    focus:ring-4 focus:ring-emerald-500/10
  `;

  return (
    <div className="min-h-screen bg-[#f7faf8] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold tracking-wide text-emerald-700">
                MEDPULS MANAGEMENT
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Add {miscName}
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Manage your records easily with manual entry or bulk Excel upload.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
              <Layers3 className="h-5 w-5 text-emerald-700" />
            </div>

            <div>
              <p className="text-xs font-medium text-gray-400">RECORD TYPE</p>
              <p className="text-sm font-bold text-gray-800">{miscName}</p>
            </div>
          </div>
        </div>

        {/* Notification */}
        {message && (
          <div
            role="alert"
            className={`flex items-start gap-3 rounded-2xl border p-4 ${
              message.type === "success"
                ? "border-emerald-200 bg-emerald-50"
                : "border-red-200 bg-red-50"
            }`}
          >
            {message.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            )}

            <p
              className={`flex-1 text-sm font-medium ${
                message.type === "success" ? "text-emerald-800" : "text-red-700"
              }`}
            >
              {message.text}
            </p>

            <button
              type="button"
              onClick={() => setMessage(null)}
              className="rounded-lg p-1 text-gray-400 transition hover:bg-white hover:text-gray-700"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Manual Entry */}
          <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
                  <ClipboardList className="h-5 w-5 text-emerald-700" />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Manual Entry
                  </h2>
                  <p className="text-sm text-gray-500">
                    Add one or multiple records.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700">
                  Record Names
                </label>

                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  {names.length} {names.length === 1 ? "Field" : "Fields"}
                </span>
              </div>

              <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1">
                {names.map((name, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-sm font-bold text-gray-500">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => handleNameChange(index, e.target.value)}
                      className={inputClasses}
                      placeholder={`Enter ${miscName.toLowerCase()} name`}
                      aria-label={`Record ${index + 1} name`}
                    />

                    {names.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeNameField(index)}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-100 text-red-500 transition hover:border-red-200 hover:bg-red-50"
                        aria-label={`Remove record ${index + 1}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addNameField}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/50 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:border-emerald-500 hover:bg-emerald-50"
              >
                <Plus className="h-4 w-4" />
                Add Another Record
              </button>

              <div className="border-t border-gray-100 pt-5">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? (
                    <BeatLoader color="white" size={8} />
                  ) : (
                    <>
                      Submit Records
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <p className="mt-3 text-center text-xs text-gray-400">
                  Records will be added to your MedPuls database.
                </p>
              </div>
            </form>
          </section>

          {/* Excel Upload */}
          <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="border-b border-gray-100 px-6 py-5 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
                  <FileSpreadsheet className="h-5 w-5 text-emerald-700" />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Bulk Excel Upload
                  </h2>
                  <p className="text-sm text-gray-500">
                    Import multiple records at once.
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleExcelSubmit} className="space-y-6 p-6 sm:p-7">
              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-700">
                  Upload Spreadsheet
                </label>

                <div
                  onClick={() => fileInputRef.current?.click()}
                  onDragEnter={handleDragEnter}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`flex min-h-[245px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-8 text-center transition-all duration-200 ${
                    isDragging
                      ? "border-emerald-500 bg-emerald-50"
                      : excelFile
                        ? "border-emerald-300 bg-emerald-50/50"
                        : "border-gray-200 bg-gray-50 hover:border-emerald-300 hover:bg-emerald-50/40"
                  }`}
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
                    {excelFile ? (
                      <FileSpreadsheet className="h-8 w-8 text-emerald-600" />
                    ) : (
                      <Upload className="h-8 w-8 text-emerald-600" />
                    )}
                  </div>

                  {excelFile ? (
                    <>
                      <p className="max-w-full break-all text-sm font-semibold text-gray-800">
                        {excelFile.name}
                      </p>

                      <p className="mt-2 text-xs text-emerald-700">
                        File selected successfully
                      </p>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExcelFile(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                          }
                        }}
                        className="mt-3 text-xs font-semibold text-red-500 hover:text-red-700"
                      >
                        Remove file
                      </button>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-semibold text-gray-800">
                        Drop your Excel file here
                      </p>

                      <p className="mt-2 text-sm text-gray-500">
                        or{" "}
                        <span className="font-semibold text-emerald-700">
                          browse files
                        </span>
                      </p>

                      <p className="mt-4 rounded-lg bg-white px-3 py-1.5 text-xs text-gray-500">
                        Supported formats: .XLSX, .XLS
                      </p>
                    </>
                  )}

                  <input
                    ref={fileInputRef}
                    id="excelFile"
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              </div>

              <div className="space-y-3 border-t border-gray-100 pt-5">
                <button
                  type="submit"
                  disabled={!excelFile || isExcelLoading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
                >
                  {isExcelLoading ? (
                    <BeatLoader color="white" size={8} />
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      Upload Excel File
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadSample}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white px-5 py-3.5 text-sm font-semibold text-emerald-700 transition hover:border-emerald-400 hover:bg-emerald-50"
                >
                  <Download className="h-4 w-4" />
                  Download Sample Template
                </button>

                <p className="pt-1 text-center text-xs text-gray-400">
                  Use the sample template to maintain the correct format.
                </p>
              </div>
            </form>
          </section>
        </div>

        {/* Bottom Information */}
        <div className="flex flex-col gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5 sm:flex-row sm:items-center">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white">
            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          </div>

          <div>
            <p className="text-sm font-semibold text-emerald-900">
              Keep your records organised
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-800/70 sm:text-sm">
              Add records individually for quick updates, or use the Excel
              template to import larger datasets efficiently.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiscComponent;
