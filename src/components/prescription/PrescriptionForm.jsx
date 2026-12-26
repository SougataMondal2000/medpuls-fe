"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  UserPlus,
  Pill,
  FileText,
  User,
  Calendar,
  Phone,
  Mail,
  Ruler,
  Weight,
  Heart,
  Activity,
  Plus,
  ClipboardList,
  Send,
  TestTube,
  Trash2,
  X,
  MapPin,
  CheckCircle2,
  Stethoscope,
  ClipboardCheck,
  Download,
} from "lucide-react";
import {
  calculateBMI,
  calculateBMIPosition,
  getBMIMessage,
} from "@/lib/bmiCalculator";
import toast, { Toaster } from "react-hot-toast";
import { BeatLoader } from "react-spinners";
import {
  createPrescription,
  downloadPrescription,
} from "@/app/actions/prescriptions";

const inputClasses =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition-all placeholder:text-gray-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10";

const selectClasses =
  "w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm text-gray-700 outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10";

const medicineFields = [
  { key: "drug", label: "Medicine", placeholder: "Select medicine" },
  { key: "dose", label: "Dosage", placeholder: "Select dosage" },
  { key: "frequency", label: "Frequency", placeholder: "Select frequency" },
  { key: "day", label: "Duration", placeholder: "Select duration" },
  { key: "remarks", label: "Instructions", placeholder: "Select instructions" },
];

const emptyMedicine = () => ({
  drug: "",
  dose: "",
  frequency: "",
  day: "",
  remarks: "",
});

const PrescriptionForm = ({ patients = [], miscData = {} }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const { test: testsData = [], ...medicinesData } = miscData;

  const [prescription, setPrescription] = useState({
    patientDetails: "",
    doctorDetails: "",
    medicines: [emptyMedicine()],
    tests: [],
    description: "",
  });

  const filteredPatients = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return patients;

    return patients.filter((patient) =>
      [patient.name, patient.phone, patient.mail]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(term)),
    );
  }, [patients, searchTerm]);

  const handlePatientSelect = (id) => {
    const patient = patients.find((p) => p._id === id);

    if (!patient) return;

    setSelectedPatient(patient);
    setPrescription((prev) => ({
      ...prev,
      patientDetails: id,
    }));

    setSearchTerm(patient.name || "");
    setShowDropdown(false);
  };

  const handleMedicineChange = (index, field, value) => {
    setPrescription((prev) => ({
      ...prev,
      medicines: prev.medicines.map((medicine, i) =>
        i === index ? { ...medicine, [field]: value } : medicine,
      ),
    }));
  };

  const addMedicine = () => {
    setPrescription((prev) => ({
      ...prev,
      medicines: [...prev.medicines, emptyMedicine()],
    }));
  };

  const removeMedicine = (index) => {
    setPrescription((prev) => ({
      ...prev,
      medicines:
        prev.medicines.length > 1
          ? prev.medicines.filter((_, i) => i !== index)
          : [emptyMedicine()],
    }));
  };

  const handleTestChange = (value) => {
    if (!value) return;

    setPrescription((prev) => ({
      ...prev,
      tests: prev.tests.includes(value) ? prev.tests : [...prev.tests, value],
    }));
  };

  const removeTest = (index) => {
    setPrescription((prev) => ({
      ...prev,
      tests: prev.tests.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!prescription.patientDetails) {
      toast.error("Please select a patient first");
      return;
    }

    const hasMedicine = prescription.medicines.some((medicine) =>
      medicine.drug.trim(),
    );

    if (!hasMedicine) {
      toast.error("Please add at least one medicine");
      return;
    }

    setIsLoading(true);

    try {
      const { data, error } = await createPrescription(prescription);

      if (error) throw new Error(error);

      toast.success("Prescription created successfully");

      const pdf = await downloadPrescription(data.id);

      if (pdf.error) {
        toast.error("Prescription saved, but PDF download failed");
        return;
      }

      const blob = new Blob([pdf.data], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `Prescription_${data.id}.pdf`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
      toast.success("Prescription PDF downloaded");
    } catch (error) {
      console.error("Prescription submission error:", error);
      toast.error(error?.message || "Error submitting prescription");
    } finally {
      setIsLoading(false);
    }
  };

  const bmi = selectedPatient
    ? calculateBMI(selectedPatient.height, selectedPatient.weight)
    : null;

  const address = selectedPatient?.address;
  const addressText = address
    ? [
        address.addressLine1,
        address.addressLine2,
        address.city,
        address.state,
        address.pincode,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  return (
    <div className="min-h-screen bg-slate-50/70 px-4 py-6 sm:px-6 lg:px-8">
      <Toaster position="bottom-right" reverseOrder={false} />

      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              MedPuls / Prescriptions
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Create Prescription
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Prepare and generate a prescription for your patient.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
              <ClipboardList className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-400">Prescription</p>
              <p className="text-sm font-semibold text-gray-800">New record</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Patient Selection */}
          <section className="overflow-visible rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5 sm:px-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                <UserPlus className="h-5 w-5 text-emerald-600" />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900">
                  Patient Information
                </h2>
                <p className="text-xs text-gray-500">
                  Search and select the patient for this prescription.
                </p>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              <div className="relative">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Search Patient <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                  <input
                    type="text"
                    placeholder="Search by patient name, phone or email..."
                    className={`${inputClasses} pl-12 pr-11`}
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setShowDropdown(true);

                      if (
                        selectedPatient &&
                        e.target.value !== selectedPatient.name
                      ) {
                        setSelectedPatient(null);
                        setPrescription((prev) => ({
                          ...prev,
                          patientDetails: "",
                        }));
                      }
                    }}
                    onFocus={() => setShowDropdown(true)}
                    onBlur={() => setTimeout(() => setShowDropdown(false), 150)}
                  />

                  {selectedPatient && (
                    <CheckCircle2 className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-500" />
                  )}
                </div>

                {showDropdown && (
                  <div className="absolute z-30 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                    {filteredPatients.length > 0 ? (
                      filteredPatients.map((patient) => (
                        <button
                          type="button"
                          key={patient._id}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => handlePatientSelect(patient._id)}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-emerald-50"
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                            {patient.name?.charAt(0)?.toUpperCase() || "P"}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-gray-800">
                              {patient.name}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-gray-500">
                              {patient.phone || "No phone"} ·{" "}
                              {patient.age ?? "—"} years
                            </p>
                          </div>

                          <User className="h-4 w-4 text-gray-400" />
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-8 text-center">
                        <User className="mx-auto mb-2 h-7 w-7 text-gray-300" />
                        <p className="text-sm font-medium text-gray-600">
                          No patients found
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          Try another name or phone number.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {!selectedPatient && (
                <div className="flex items-start gap-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4">
                  <Search className="mt-0.5 h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      No patient selected
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Select a patient to view their details and health
                      information.
                    </p>
                  </div>
                </div>
              )}

              {selectedPatient && (
                <div className="overflow-hidden rounded-2xl border border-emerald-100">
                  <div className="bg-gradient-to-r from-emerald-700 to-green-600 p-5 text-white sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold">
                          {selectedPatient.name?.charAt(0)?.toUpperCase() ||
                            "P"}
                        </div>

                        <div>
                          <p className="text-xs font-medium text-emerald-100">
                            Selected Patient
                          </p>
                          <h3 className="mt-1 text-xl font-bold">
                            {selectedPatient.name}
                          </h3>
                          <p className="mt-1 text-sm text-emerald-100">
                            {selectedPatient.sex || "—"} ·{" "}
                            {selectedPatient.age ?? "—"} years
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPatient(null);
                          setSearchTerm("");
                          setPrescription((prev) => ({
                            ...prev,
                            patientDetails: "",
                          }));
                        }}
                        className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20 sm:self-center"
                      >
                        <X className="h-4 w-4" />
                        Change patient
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 bg-white p-5 sm:grid-cols-2 lg:grid-cols-4 sm:p-6">
                    <PatientInfo
                      icon={Phone}
                      label="Phone"
                      value={selectedPatient.phone}
                    />
                    <PatientInfo
                      icon={Mail}
                      label="Email"
                      value={selectedPatient.mail}
                    />
                    <PatientInfo
                      icon={Heart}
                      label="Pulse"
                      value={selectedPatient.pulse}
                    />
                    <PatientInfo
                      icon={Activity}
                      label="Blood Pressure"
                      value={selectedPatient.bp}
                    />
                    <PatientInfo
                      icon={Ruler}
                      label="Height"
                      value={
                        selectedPatient.height
                          ? `${selectedPatient.height} cm`
                          : ""
                      }
                    />
                    <PatientInfo
                      icon={Weight}
                      label="Weight"
                      value={
                        selectedPatient.weight
                          ? `${selectedPatient.weight} kg`
                          : ""
                      }
                    />
                    <PatientInfo
                      icon={Calendar}
                      label="Age"
                      value={
                        selectedPatient.age != null
                          ? `${selectedPatient.age} years`
                          : ""
                      }
                    />
                    <PatientInfo
                      icon={MapPin}
                      label="Address"
                      value={addressText}
                    />
                  </div>

                  {/* BMI */}
                  <div className="border-t border-gray-100 bg-gray-50/70 p-5 sm:p-6">
                    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2">
                        <Activity className="h-5 w-5 text-emerald-600" />
                        <h4 className="font-semibold text-gray-800">
                          BMI Overview
                        </h4>
                      </div>

                      <span className="text-2xl font-bold text-emerald-700">
                        {bmi ?? "—"}
                        <span className="ml-1 text-xs font-medium text-gray-400">
                          kg/m²
                        </span>
                      </span>
                    </div>

                    <div className="relative mb-3 h-3 overflow-hidden rounded-full bg-gray-200">
                      <div className="flex h-full">
                        <div className="w-1/5 bg-sky-300" />
                        <div className="w-1/5 bg-emerald-400" />
                        <div className="w-1/5 bg-yellow-400" />
                        <div className="w-1/5 bg-orange-400" />
                        <div className="w-1/5 bg-red-400" />
                      </div>

                      {bmi != null && (
                        <div
                          className="absolute top-0 h-full w-1 rounded-full bg-gray-900 shadow"
                          style={{
                            left: `${calculateBMIPosition(bmi)}%`,
                          }}
                        />
                      )}
                    </div>

                    <div className="flex justify-between gap-1 text-[10px] text-gray-500 sm:text-xs">
                      <span>Underweight</span>
                      <span>Normal</span>
                      <span>Overweight</span>
                      <span>Obese</span>
                      <span>Severely obese</span>
                    </div>

                    <p className="mt-4 rounded-xl border border-emerald-100 bg-white p-4 text-sm text-gray-600">
                      {bmi != null
                        ? getBMIMessage(bmi)
                        : "Height and weight are needed to calculate BMI."}
                    </p>
                  </div>

                  {/* Medical History */}
                  <div className="border-t border-gray-100 bg-white p-5 sm:p-6">
                    <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800">
                      <ClipboardCheck className="h-4 w-4 text-emerald-600" />
                      Medical History
                    </h4>

                    {selectedPatient.medicalHistory?.filter(Boolean).length ? (
                      <div className="flex flex-wrap gap-2">
                        {selectedPatient.medicalHistory
                          .filter(Boolean)
                          .map((item, index) => (
                            <span
                              key={index}
                              className="rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700"
                            >
                              {item}
                            </span>
                          ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-400">
                        No medical history recorded.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Medicines */}
          <section className="rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                  <Pill className="h-5 w-5 text-emerald-600" />
                </div>

                <div>
                  <h2 className="font-semibold text-gray-900">Medicines</h2>
                  <p className="text-xs text-gray-500">
                    Add medicines and their dosage instructions.
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                {prescription.medicines.length}{" "}
                {prescription.medicines.length === 1 ? "Medicine" : "Medicines"}
              </span>
            </div>

            <div className="space-y-4 p-5 sm:p-7">
              {prescription.medicines.map((medicine, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4 sm:p-5"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-xs font-bold text-emerald-700">
                        {index + 1}
                      </span>
                      <h3 className="text-sm font-semibold text-gray-800">
                        Medicine Details
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeMedicine(index)}
                      className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                    {medicineFields.map((field) => (
                      <div key={field.key}>
                        <label className="mb-2 block text-xs font-semibold text-gray-600">
                          {field.label}
                        </label>

                        <select
                          className={selectClasses}
                          value={medicine[field.key]}
                          onChange={(e) =>
                            handleMedicineChange(
                              index,
                              field.key,
                              e.target.value,
                            )
                          }
                        >
                          <option value="">{field.placeholder}</option>

                          {medicinesData[field.key]?.map((item, i) => (
                            <option key={i} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addMedicine}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/50 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:border-emerald-500 hover:bg-emerald-50 sm:w-auto"
              >
                <Plus className="h-4 w-4" />
                Add Another Medicine
              </button>
            </div>
          </section>

          {/* Tests */}
          <section className="rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5 sm:px-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">
                <TestTube className="h-5 w-5 text-blue-600" />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900">
                  Recommended Tests
                </h2>
                <p className="text-xs text-gray-500">
                  Add diagnostic or laboratory tests to the prescription.
                </p>
              </div>
            </div>

            <div className="space-y-4 p-5 sm:p-7">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Select Test
                </label>

                <select
                  className={selectClasses}
                  value=""
                  onChange={(e) => handleTestChange(e.target.value)}
                >
                  <option value="">Choose a test to add...</option>
                  {testsData.map((test, index) => (
                    <option
                      key={index}
                      value={test}
                      disabled={prescription.tests.includes(test)}
                    >
                      {test}
                    </option>
                  ))}
                </select>
              </div>

              {prescription.tests.length > 0 ? (
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    Selected Tests ({prescription.tests.length})
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {prescription.tests.map((test, index) => (
                      <span
                        key={`${test}-${index}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700"
                      >
                        <TestTube className="h-4 w-4" />
                        {test}

                        <button
                          type="button"
                          onClick={() => removeTest(index)}
                          aria-label={`Remove ${test}`}
                          className="rounded-md p-0.5 transition hover:bg-blue-100"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-5 text-center">
                  <TestTube className="mx-auto mb-2 h-6 w-6 text-gray-300" />
                  <p className="text-sm text-gray-500">No tests added yet.</p>
                </div>
              )}
            </div>
          </section>

          {/* Description */}
          <section className="rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5 sm:px-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50">
                <FileText className="h-5 w-5 text-purple-600" />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900">
                  Additional Instructions
                </h2>
                <p className="text-xs text-gray-500">
                  Include diagnosis, advice, or other relevant notes.
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <textarea
                className={`${inputClasses} min-h-[180px] resize-y leading-6`}
                placeholder="Write prescription notes, diagnosis, dietary advice, follow-up instructions..."
                value={prescription.description}
                onChange={(e) =>
                  setPrescription((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
              />
            </div>
          </section>

          {/* Submit */}
          <div className="sticky bottom-3 z-20 rounded-2xl border border-gray-100 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-gray-900">
                  Ready to create prescription?
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  The prescription will be saved and a PDF will be generated.
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isLoading ? (
                  <>
                    <BeatLoader color="#ffffff" size={9} />
                    <span>Creating Prescription...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Create Prescription
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

const PatientInfo = ({ icon: Icon, label, value }) => (
  <div className="flex min-w-0 items-start gap-3">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
      <Icon className="h-4 w-4 text-emerald-600" />
    </div>

    <div className="min-w-0">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 break-words text-sm font-medium text-gray-800">
        {value || "Not provided"}
      </p>
    </div>
  </div>
);

export default PrescriptionForm;
