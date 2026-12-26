"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Trash2,
  Edit3,
  Eye,
  Search,
  Users,
  UserRound,
  ClipboardList,
  Plus,
  X,
  Save,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Phone,
  Mail,
  MapPin,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";

import {
  getPatient,
  updatePatient,
  deletePatient,
} from "@/app/actions/patients";

import PrescriptionPreview from "@/components/prescription/PrescriptionPreview";

import {
  calculateBMI,
  calculateBMIPosition,
  getBMIMessage,
} from "@/lib/bmiCalculator";

const ITEMS_PER_PAGE = 10;

const inputClasses =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10";

const labelClasses = "mb-1.5 block text-xs font-semibold text-gray-600";

const PatientManagementTable = ({ initialPatients = [] }) => {
  const [patients, setPatients] = useState(initialPatients);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedPatient, setSelectedPatient] = useState(null);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [previewLoadingId, setPreviewLoadingId] = useState(null);

  const [notification, setNotification] = useState({
    type: "",
    message: "",
  });

  // Keep local data synchronized when the server provides new initial data.
  useEffect(() => {
    setPatients(initialPatients ?? []);
  }, [initialPatients]);

  const showNotification = (type, message) => {
    setNotification({ type, message });
  };

  const closeEditModal = () => {
    if (isSaving) return;
    setIsEditModalOpen(false);
    setSelectedPatient(null);
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setIsDeleteModalOpen(false);
    setSelectedPatient(null);
  };

  // Search
  const filteredPatients = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return patients;

    return patients.filter((patient) => {
      const searchableValues = [
        patient.name,
        patient.phone,
        patient.mail,
        patient.age,
        patient.sex,
        patient.guardianName,
        patient.address?.city,
      ];

      return searchableValues.some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(query),
      );
    });
  }, [patients, searchTerm]);

  // Pagination
  const totalPages = Math.ceil(filteredPatients.length / ITEMS_PER_PAGE);

  const paginatedPatients = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    return filteredPatients.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredPatients, currentPage]);

  const startRecord =
    filteredPatients.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;

  const endRecord = Math.min(
    currentPage * ITEMS_PER_PAGE,
    filteredPatients.length,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  useEffect(() => {
    if (currentPage > Math.max(totalPages, 1)) {
      setCurrentPage(Math.max(totalPages, 1));
    }
  }, [currentPage, totalPages]);

  // Summary statistics
  const totalPatients = patients.length;

  const malePatients = patients.filter(
    (patient) => patient.sex?.toLowerCase() === "male",
  ).length;

  const femalePatients = patients.filter(
    (patient) => patient.sex?.toLowerCase() === "female",
  ).length;

  // Prescription preview
  const handlePreviewPrescription = async (patientId) => {
    setPreviewLoadingId(patientId);

    try {
      const { data: patient, error } = await getPatient(patientId);

      if (error) throw new Error(error);

      if (patient?.previousPrescriptions?.length > 0) {
        setSelectedPrescription(patient);
        setShowPreview(true);
      } else {
        showNotification(
          "info",
          "No previous prescriptions found for this patient.",
        );
      }
    } catch (error) {
      showNotification(
        "error",
        error.message || "Unable to load prescriptions.",
      );
    } finally {
      setPreviewLoadingId(null);
    }
  };

  // Edit patient
  const handleEditPatient = async (e) => {
    e.preventDefault();

    if (!selectedPatient?._id) return;

    setIsSaving(true);
    setNotification({ type: "", message: "" });

    try {
      const payload = {
        ...selectedPatient,
        medicalHistory: (selectedPatient.medicalHistory ?? [])
          .map((item) => String(item).trim())
          .filter(Boolean),
      };

      const { data: updated, error } = await updatePatient(
        selectedPatient._id,
        payload,
      );

      if (error) throw new Error(error);
      if (!updated?._id) {
        throw new Error("Patient could not be updated.");
      }

      setPatients((prev) =>
        prev.map((patient) =>
          patient._id === updated._id ? updated : patient,
        ),
      );

      setIsEditModalOpen(false);
      setSelectedPatient(null);

      showNotification("success", "Patient details updated successfully.");
    } catch (error) {
      showNotification("error", error.message || "Unable to update patient.");
    } finally {
      setIsSaving(false);
    }
  };

  // Delete patient
  const handleDeletePatient = async () => {
    if (!selectedPatient?._id) return;

    setIsDeleting(true);

    try {
      const { error } = await deletePatient(selectedPatient._id);

      if (error) throw new Error(error);

      setPatients((prev) =>
        prev.filter((patient) => patient._id !== selectedPatient._id),
      );

      setIsDeleteModalOpen(false);
      setSelectedPatient(null);

      showNotification("success", "Patient deleted successfully.");
    } catch (error) {
      showNotification("error", error.message || "Unable to delete patient.");
    } finally {
      setIsDeleting(false);
    }
  };

  const openEditModal = (patient) => {
    setSelectedPatient({
      ...patient,
      address: {
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        pincode: "",
        ...(patient.address ?? {}),
      },
      medicalHistory: [...(patient.medicalHistory ?? [])],
    });

    setIsEditModalOpen(true);
  };

  const openDeleteModal = (patient) => {
    setSelectedPatient(patient);
    setIsDeleteModalOpen(true);
  };

  const updatePatientField = (key, value) => {
    setSelectedPatient((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateAddressField = (key, value) => {
    setSelectedPatient((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        [key]: value,
      },
    }));
  };

  const editMedicalHistory = (value) => {
    setSelectedPatient((prev) => ({
      ...prev,
      medicalHistory: value.split("\n"),
    }));
  };

  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  return (
    <div className="min-h-screen bg-[#f7faf8] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-2 text-sm text-gray-400">
            <span>Dashboard</span>
            <span>/</span>
            <span className="font-semibold text-emerald-600">Patients</span>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
                <Users size={24} />
              </div>

              <div>
                <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                  Manage Patients
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  View, update and manage your registered patients.
                </p>
              </div>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3">
              <ShieldCheck size={18} className="text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-700">
                Patient Management
              </span>
            </div>
          </div>
        </div>

        {/* Notifications */}
        {notification.message && (
          <div
            role="alert"
            className={`mb-6 flex items-start gap-3 rounded-xl border p-4 ${
              notification.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : notification.type === "info"
                  ? "border-blue-200 bg-blue-50 text-blue-800"
                  : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {notification.type === "success" ? (
              <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
            ) : (
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
            )}

            <p className="flex-1 text-sm font-medium">{notification.message}</p>

            <button
              type="button"
              onClick={() => setNotification({ type: "", message: "" })}
              className="rounded-lg p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X size={17} />
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard
            title="Total Patients"
            value={totalPatients}
            icon={Users}
            description="All registered patients"
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
          />

          <StatCard
            title="Male Patients"
            value={malePatients}
            icon={UserRound}
            description="Registered male patients"
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
          />

          <StatCard
            title="Female Patients"
            value={femalePatients}
            icon={UserRound}
            description="Registered female patients"
            iconBg="bg-pink-50"
            iconColor="text-pink-600"
          />
        </div>

        {/* Main Table Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {/* Table Header */}
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Patient Directory
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage patient profiles and prescription records.
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, phone, email..."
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
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/80">
                  {[
                    "Patient",
                    "Age / Sex",
                    "Contact",
                    "Prescriptions",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className={`px-5 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 ${
                        heading === "Actions" ? "text-center" : "text-left"
                      }`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedPatients.length > 0 ? (
                  paginatedPatients.map((patient, index) => (
                    <tr
                      key={patient._id}
                      className="transition-colors hover:bg-emerald-50/40"
                    >
                      {/* Patient */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm font-bold uppercase text-emerald-700">
                            {patient.name?.charAt(0) || "P"}
                          </div>

                          <div>
                            <p className="font-semibold text-gray-900">
                              {patient.name || "Unnamed Patient"}
                            </p>
                            <p className="mt-0.5 text-xs text-gray-400">
                              {patient.address?.city || "Location not added"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Age / Sex */}
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-gray-800">
                          {patient.age || "—"} years
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {patient.sex || "Not specified"}
                        </p>
                      </td>

                      {/* Contact */}
                      <td className="px-5 py-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <Phone size={13} className="text-gray-400" />
                            {patient.phone || "—"}
                          </div>

                          {patient.mail && (
                            <div className="flex items-center gap-2 text-xs text-gray-400">
                              <Mail size={13} />
                              <span className="max-w-[180px] truncate">
                                {patient.mail}
                              </span>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Prescriptions */}
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                          <ClipboardList size={14} />
                          {patient.previousPrescriptions?.length || 0}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <ActionButton
                            title="View prescriptions"
                            onClick={() =>
                              handlePreviewPrescription(patient._id)
                            }
                            disabled={previewLoadingId === patient._id}
                            color="emerald"
                          >
                            {previewLoadingId === patient._id ? (
                              <Loader2 size={16} className="animate-spin" />
                            ) : (
                              <Eye size={16} />
                            )}
                          </ActionButton>

                          <ActionButton
                            title="Edit patient"
                            onClick={() => openEditModal(patient)}
                            color="blue"
                          >
                            <Edit3 size={16} />
                          </ActionButton>

                          <ActionButton
                            title="Delete patient"
                            onClick={() => openDeleteModal(patient)}
                            color="red"
                          >
                            <Trash2 size={16} />
                          </ActionButton>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-5 py-16 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                        <Users size={25} />
                      </div>

                      <h3 className="mt-4 font-bold text-gray-800">
                        No patients found
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        {searchTerm
                          ? "Try another search term."
                          : "Registered patients will appear here."}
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

          {/* Pagination Footer */}
          <div className="flex flex-col gap-4 border-t border-gray-100 px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-gray-800">
                {startRecord}-{endRecord}
              </span>{" "}
              of{" "}
              <span className="font-bold text-gray-800">
                {filteredPatients.length}
              </span>{" "}
              patients
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1 || totalPages === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              {pageNumbers.map((page) => (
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
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages || totalPages === 0}
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* EDIT PATIENT MODAL */}
      {isEditModalOpen && selectedPatient && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-gray-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeEditModal();
          }}
        >
          <div className="my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Edit3 size={19} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Edit Patient
                  </h2>
                  <p className="text-xs text-gray-500">
                    Update patient information
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeEditModal}
                disabled={isSaving}
                className="rounded-xl p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40"
                aria-label="Close edit modal"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleEditPatient} className="p-6">
              <div className="space-y-7">
                {/* Personal Details */}
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-gray-900">
                    <UserRound size={17} className="text-emerald-600" />
                    Personal Information
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[
                      { key: "name", label: "Full Name" },
                      { key: "age", label: "Age", type: "number" },
                      { key: "sex", label: "Sex" },
                      { key: "guardianName", label: "Guardian Name" },
                    ].map(({ key, label, type = "text" }) => (
                      <label key={key}>
                        <span className={labelClasses}>{label}</span>
                        {key === "sex" ? (
                          <select
                            className={inputClasses}
                            value={selectedPatient[key] ?? ""}
                            onChange={(e) =>
                              updatePatientField(key, e.target.value)
                            }
                          >
                            <option value="">Select sex</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        ) : (
                          <input
                            className={inputClasses}
                            type={type}
                            min={type === "number" ? "0" : undefined}
                            value={selectedPatient[key] ?? ""}
                            onChange={(e) =>
                              updatePatientField(key, e.target.value)
                            }
                          />
                        )}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Contact Details */}
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-gray-900">
                    <Phone size={17} className="text-emerald-600" />
                    Contact Information
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[
                      { key: "phone", label: "Phone Number", type: "tel" },
                      { key: "mail", label: "Email Address", type: "email" },
                    ].map(({ key, label, type }) => (
                      <label key={key}>
                        <span className={labelClasses}>{label}</span>
                        <input
                          className={inputClasses}
                          type={type}
                          value={selectedPatient[key] ?? ""}
                          onChange={(e) =>
                            updatePatientField(key, e.target.value)
                          }
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-gray-900">
                    <MapPin size={17} className="text-emerald-600" />
                    Address Details
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[
                      { key: "addressLine1", label: "Address Line 1" },
                      { key: "addressLine2", label: "Address Line 2" },
                      { key: "city", label: "City" },
                      { key: "state", label: "State" },
                      { key: "pincode", label: "Pincode" },
                    ].map(({ key, label }) => (
                      <label key={key}>
                        <span className={labelClasses}>{label}</span>
                        <input
                          className={inputClasses}
                          value={selectedPatient.address?.[key] ?? ""}
                          onChange={(e) =>
                            updateAddressField(key, e.target.value)
                          }
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Medical Details */}
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-gray-900">
                    <HeartPulse size={17} className="text-emerald-600" />
                    Medical Information
                  </h3>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[
                      { key: "height", label: "Height (cm)", type: "number" },
                      { key: "weight", label: "Weight (kg)", type: "number" },
                      { key: "pulse", label: "Pulse (bpm)" },
                      { key: "bp", label: "Blood Pressure" },
                    ].map(({ key, label, type = "text" }) => (
                      <label key={key}>
                        <span className={labelClasses}>{label}</span>
                        <input
                          className={inputClasses}
                          type={type}
                          min={type === "number" ? "0" : undefined}
                          step={type === "number" ? "0.1" : undefined}
                          value={selectedPatient[key] ?? ""}
                          onChange={(e) =>
                            updatePatientField(key, e.target.value)
                          }
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* Medical History */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-900">
                    <ClipboardList size={17} className="text-emerald-600" />
                    Medical History
                  </h3>

                  <p className="mb-2 text-xs text-gray-500">
                    Enter one medical condition per line.
                  </p>

                  <textarea
                    rows={4}
                    className={inputClasses}
                    placeholder="Enter medical history..."
                    value={(selectedPatient.medicalHistory ?? []).join("\n")}
                    onChange={(e) => editMedicalHistory(e.target.value)}
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeEditModal}
                  disabled={isSaving}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSaving ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={17} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {isDeleteModalOpen && selectedPatient && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDeleteModal();
          }}
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <Trash2 size={25} />
            </div>

            <h2 className="mt-5 text-center text-xl font-bold text-gray-900">
              Delete Patient?
            </h2>

            <p className="mt-2 text-center text-sm leading-relaxed text-gray-500">
              Are you sure you want to delete{" "}
              <span className="font-bold text-gray-800">
                {selectedPatient.name}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="w-full rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeletePatient}
                disabled={isDeleting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={17} />
                    Delete Patient
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRESCRIPTION PREVIEW */}
      {showPreview && selectedPrescription && (
        <PrescriptionPreview
          selectedPrescription={selectedPrescription}
          setShowPreview={setShowPreview}
          calculateBMI={calculateBMI}
          calculateBMIPosition={calculateBMIPosition}
          getBMIMessage={getBMIMessage}
        />
      )}
    </div>
  );
};

// Reusable statistics card
const StatCard = ({
  title,
  value,
  icon: Icon,
  description,
  iconBg,
  iconColor,
}) => (
  <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
          {value}
        </p>
      </div>

      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
      >
        <Icon size={23} />
      </div>
    </div>

    <p className="mt-3 text-xs text-gray-400">{description}</p>
  </div>
);

// Reusable action button
const ActionButton = ({
  children,
  onClick,
  title,
  color,
  disabled = false,
}) => {
  const colors = {
    emerald: "bg-emerald-50 text-emerald-600 hover:bg-emerald-100",
    blue: "bg-blue-50 text-blue-600 hover:bg-blue-100",
    red: "bg-red-50 text-red-600 hover:bg-red-100",
  };

  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-9 w-9 items-center justify-center rounded-xl transition disabled:cursor-not-allowed disabled:opacity-50 ${colors[color]}`}
    >
      {children}
    </button>
  );
};

export default PatientManagementTable;
