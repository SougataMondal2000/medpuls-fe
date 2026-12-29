"use client";

import React, { useEffect, useState } from "react";
import {
  Trash2,
  Edit3,
  Eye,
  Users,
  UserRound,
  ClipboardList,
  Plus,
  X,
  Save,
  Loader2,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Phone,
  Mail,
  MapPin,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import PageContainer from "@/components/layout/PageContainer";
import PageHeader from "@/components/layout/PageHeader";
import ActionButton from "@/components/ui/ActionButton";
import DataTable from "@/components/ui/DataTable";
import StatCard from "@/components/ui/StatCard";
import {
  getPatientSearchValues,
  patientColumns,
} from "@/components/patients/patientColumns";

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

const inputClasses =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10";

const labelClasses = "mb-1.5 block text-xs font-semibold text-gray-600";

const PatientManagementTable = ({ initialPatients = [], doctorId }) => {
  const [patients, setPatients] = useState(initialPatients);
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

  return (
    <PageContainer>
        <PageHeader
          breadcrumbs={[{ label: "Patients" }]}
          icon={Users}
          title="Manage Patients"
          description="View, update and manage your registered patients."
          badge="Patient Management"
        />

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

        <DataTable
          title="Patient Directory"
          description="Manage patient profiles and prescription records."
          columns={patientColumns((patient) => (
            <>
              <ActionButton
                title="View prescriptions"
                onClick={() => handlePreviewPrescription(patient._id)}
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
                title={
                  patient.parentId === doctorId
                    ? "Delete patient"
                    : "Only the parent doctor can delete this patient"
                }
                onClick={() => openDeleteModal(patient)}
                disabled={patient.parentId !== doctorId}
                color="red"
              >
                <Trash2 size={16} />
              </ActionButton>
            </>
          ))}
          rows={patients}
          getSearchValues={getPatientSearchValues}
          searchPlaceholder="Search by name, phone, email..."
          itemLabel="patients"
          emptyIcon={Users}
          emptyDescription="Registered patients will appear here."
        />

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
                            required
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
                            required={key !== "guardianName"}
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
                          required={key === "phone"}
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
    </PageContainer>
  );
};

export default PatientManagementTable;
