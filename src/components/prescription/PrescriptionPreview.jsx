"use client";

import React, { useMemo } from "react";
import {
  X,
  User,
  Phone,
  Mail,
  UserPlus,
  Ruler,
  Weight,
  Activity,
  Heart,
  HeartPulse,
  Home,
  FileText,
  Pill,
  TestTube,
  Calendar,
  MapPin,
  ClipboardList,
  ShieldCheck,
  Clock,
  Stethoscope,
} from "lucide-react";

const PrescriptionPreview = ({
  selectedPrescription,
  setShowPreview,
  calculateBMI,
  calculateBMIPosition,
  getBMIMessage,
}) => {
  const patient = selectedPrescription ?? {};

  const prescriptions = patient.previousPrescriptions ?? [];
  const medicalHistory = patient.medicalHistory ?? [];
  const address = patient.address ?? {};

  const bmi = useMemo(() => {
    if (
      !patient.height ||
      !patient.weight ||
      Number(patient.height) <= 0 ||
      Number(patient.weight) <= 0
    ) {
      return null;
    }

    return calculateBMI(patient.height, patient.weight);
  }, [patient.height, patient.weight, calculateBMI]);

  const bmiPosition =
    bmi !== null
      ? Math.max(0, Math.min(100, Number(calculateBMIPosition(bmi))))
      : 0;

  const closePreview = () => setShowPreview(false);

  const addressEntries = [
    ["Address Line 1", address.addressLine1],
    ["Address Line 2", address.addressLine2],
    ["City", address.city],
    ["State", address.state],
    ["Pincode", address.pincode],
  ].filter(([, value]) => value);

  const formatValue = (value, fallback = "Not provided") =>
    value !== undefined && value !== null && value !== "" ? value : fallback;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-gray-950/50 p-2 backdrop-blur-sm sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closePreview();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="prescription-preview-title"
        className="flex max-h-[96vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[#f7faf8] shadow-2xl sm:max-h-[92vh]"
      >
        {/* Sticky Header */}
        <div className="z-20 flex shrink-0 items-center justify-between border-b border-gray-100 bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <FileText size={22} />
            </div>

            <div>
              <h2
                id="prescription-preview-title"
                className="text-lg font-extrabold text-gray-900 sm:text-xl"
              >
                Patient Records
              </h2>
              <p className="mt-0.5 text-xs text-gray-500">
                Patient information and prescription history
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closePreview}
            aria-label="Close patient records"
            className="rounded-xl border border-gray-100 p-2.5 text-gray-400 transition hover:border-red-100 hover:bg-red-50 hover:text-red-500"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-4 sm:p-6 lg:p-7">
          {/* Patient Overview */}
          <div className="overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm">
            <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 px-5 py-6 text-white sm:px-7">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-2xl font-extrabold uppercase">
                  {patient.name?.charAt(0) || "P"}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-100">
                    Patient Profile
                  </p>

                  <h3 className="mt-1 break-words text-2xl font-extrabold">
                    {formatValue(patient.name, "Unnamed Patient")}
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-lg bg-white/15 px-3 py-1 text-xs font-semibold">
                      {formatValue(patient.age, "Age not provided")}{" "}
                      {patient.age ? "years" : ""}
                    </span>

                    <span className="rounded-lg bg-white/15 px-3 py-1 text-xs font-semibold">
                      {formatValue(patient.sex, "Sex not provided")}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold sm:self-center">
                  <ShieldCheck size={16} />
                  Patient Record
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 sm:p-6">
              <InfoItem
                icon={Phone}
                label="Phone Number"
                value={patient.phone}
              />

              <InfoItem
                icon={Mail}
                label="Email Address"
                value={patient.mail}
              />

              <InfoItem
                icon={UserPlus}
                label="Guardian Name"
                value={patient.guardianName}
              />

              <InfoItem
                icon={Calendar}
                label="Age"
                value={patient.age ? `${patient.age} years` : null}
              />
            </div>
          </div>

          {/* Address */}
          <SectionCard
            icon={MapPin}
            title="Address Information"
            description="Patient's registered residential address."
          >
            {addressEntries.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {addressEntries.map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-gray-100 bg-gray-50/70 p-4"
                  >
                    <p className="text-xs font-semibold text-gray-400">
                      {label}
                    </p>
                    <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState message="No address information available." />
            )}
          </SectionCard>

          {/* Health Metrics */}
          <SectionCard
            icon={HeartPulse}
            title="Health Metrics"
            description="Recorded physical measurements and vital signs."
          >
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <MetricCard
                icon={Heart}
                label="Pulse"
                value={formatValue(patient.pulse, "—")}
                unit={patient.pulse ? "bpm" : ""}
              />

              <MetricCard
                icon={Activity}
                label="Blood Pressure"
                value={formatValue(patient.bp, "—")}
                unit=""
              />

              <MetricCard
                icon={Ruler}
                label="Height"
                value={formatValue(patient.height, "—")}
                unit={patient.height ? "cm" : ""}
              />

              <MetricCard
                icon={Weight}
                label="Weight"
                value={formatValue(patient.weight, "—")}
                unit={patient.weight ? "kg" : ""}
              />
            </div>

            {/* BMI */}
            {bmi !== null && (
              <div className="mt-5 rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-5 sm:p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Activity size={19} className="text-emerald-600" />
                      <h3 className="font-bold text-gray-900">BMI Overview</h3>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Calculated using recorded height and weight.
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-3xl font-extrabold text-emerald-700">
                      {bmi}
                    </p>
                    <p className="text-xs font-semibold text-gray-500">
                      Body Mass Index
                    </p>
                  </div>
                </div>

                <div className="relative mb-3 h-3 overflow-hidden rounded-full bg-gray-200">
                  <div className="absolute inset-0 flex">
                    <div className="w-[20%] bg-sky-400" />
                    <div className="w-[20%] bg-emerald-500" />
                    <div className="w-[20%] bg-yellow-400" />
                    <div className="w-[20%] bg-orange-400" />
                    <div className="w-[20%] bg-red-500" />
                  </div>

                  <div
                    className="absolute top-[-3px] h-5 w-1 rounded-full border border-white bg-gray-900 shadow"
                    style={{
                      left: `${bmiPosition}%`,
                      transform: "translateX(-50%)",
                    }}
                  />
                </div>

                <div className="flex justify-between gap-1 text-center text-[9px] font-semibold text-gray-500 sm:text-xs">
                  <span>
                    Underweight
                    <br />
                    &lt;18.5
                  </span>
                  <span>
                    Normal
                    <br />
                    18.5–24.9
                  </span>
                  <span>
                    Overweight
                    <br />
                    25–29.9
                  </span>
                  <span>
                    Obese
                    <br />
                    30–34.9
                  </span>
                  <span>
                    Severe
                    <br />
                    ≥35
                  </span>
                </div>

                <div className="mt-5 rounded-xl border border-emerald-100 bg-white p-4">
                  <p className="text-sm leading-relaxed text-gray-600">
                    {getBMIMessage(bmi)}
                  </p>
                </div>

                <p className="mt-3 text-xs text-gray-400">
                  BMI is a screening measure, not a standalone diagnosis.
                  Interpret it in the patient's clinical context.
                </p>
              </div>
            )}
          </SectionCard>

          {/* Medical History */}
          <SectionCard
            icon={ClipboardList}
            title="Medical History"
            description="Previously recorded medical conditions."
          >
            {medicalHistory.filter(Boolean).length > 0 ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {medicalHistory.filter(Boolean).map((condition, index) => (
                  <div
                    key={`${condition}-${index}`}
                    className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-4"
                  >
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-700">
                      {index + 1}
                    </div>

                    <p className="text-sm font-medium leading-relaxed text-gray-700">
                      {condition}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState message="No medical history recorded." />
            )}
          </SectionCard>

          {/* Previous Prescriptions */}
          <SectionCard
            icon={FileText}
            title="Previous Prescriptions"
            description={`${prescriptions.length} prescription${prescriptions.length === 1 ? "" : "s"} available in this patient record.`}
          >
            {prescriptions.length > 0 ? (
              <div className="space-y-5">
                {prescriptions.map((prescription, index) => (
                  <div
                    key={prescription._id || index}
                    className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
                  >
                    {/* Prescription Header */}
                    <div className="flex flex-col justify-between gap-3 border-b border-gray-100 bg-gray-50/70 px-5 py-4 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                          <FileText size={19} />
                        </div>

                        <div>
                          <h4 className="font-bold text-gray-900">
                            Prescription #{index + 1}
                          </h4>
                          <p className="mt-0.5 text-xs text-gray-500">
                            Prescription record
                          </p>
                        </div>
                      </div>

                      {prescription.date && (
                        <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                          <Calendar size={14} />
                          {prescription.date}
                        </div>
                      )}
                    </div>

                    <div className="space-y-6 p-5">
                      {/* Medicines */}
                      <PrescriptionSection
                        icon={Pill}
                        title="Medicines"
                        count={prescription.medicines?.length || 0}
                      >
                        {prescription.medicines?.length > 0 ? (
                          <div className="space-y-3">
                            {prescription.medicines.map((medicine, i) => (
                              <div
                                key={medicine._id || i}
                                className="rounded-xl border border-gray-100 bg-gray-50/70 p-4"
                              >
                                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                  <p className="font-bold text-gray-900">
                                    {formatValue(
                                      medicine.drug,
                                      "Unnamed medicine",
                                    )}
                                  </p>

                                  <span className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                    {formatValue(
                                      medicine.dose,
                                      "Dose not specified",
                                    )}
                                  </span>
                                </div>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                  <MedicineDetail
                                    label="Frequency"
                                    value={medicine.frequency}
                                  />

                                  <MedicineDetail
                                    label="Duration"
                                    value={medicine.day}
                                  />

                                  <div className="sm:col-span-2">
                                    <MedicineDetail
                                      label="Remarks"
                                      value={medicine.remarks}
                                    />
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <EmptyState message="No medicines recorded." />
                        )}
                      </PrescriptionSection>

                      {/* Description */}
                      <PrescriptionSection icon={FileText} title="Description">
                        {prescription.description?.filter(Boolean).length >
                        0 ? (
                          <ul className="space-y-2">
                            {prescription.description
                              .filter(Boolean)
                              .map((desc, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 rounded-xl bg-gray-50/70 p-3 text-sm text-gray-700"
                                >
                                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                                  <span>{desc}</span>
                                </li>
                              ))}
                          </ul>
                        ) : (
                          <EmptyState message="No description available." />
                        )}
                      </PrescriptionSection>

                      {/* Tests */}
                      <PrescriptionSection
                        icon={TestTube}
                        title="Tests"
                        count={prescription.tests?.length || 0}
                      >
                        {prescription.tests?.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {prescription.tests.map((test, i) => (
                              <span
                                key={i}
                                className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700"
                              >
                                <TestTube size={14} />
                                {test}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <EmptyState message="No tests mentioned in this prescription." />
                        )}
                      </PrescriptionSection>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState message="No previous prescriptions available." />
            )}
          </SectionCard>
        </div>

        {/* Sticky Footer */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-gray-100 bg-white px-5 py-4 sm:px-7">
          <div className="hidden items-center gap-2 text-xs text-gray-400 sm:flex">
            <ShieldCheck size={15} className="text-emerald-600" />
            Confidential patient information
          </div>

          <button
            type="button"
            onClick={closePreview}
            className="ml-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
          >
            <X size={17} />
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};

/* Reusable Section Card */
const SectionCard = ({ icon: Icon, title, description, children }) => (
  <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
    <div className="mb-5 flex items-start gap-3 border-b border-gray-100 pb-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
        <Icon size={20} />
      </div>

      <div>
        <h3 className="font-bold text-gray-900">{title}</h3>
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      </div>
    </div>

    {children}
  </section>
);

/* Reusable Patient Information Item */
const InfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex min-w-0 items-start gap-3">
    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
      <Icon size={17} />
    </div>

    <div className="min-w-0">
      <p className="text-xs font-semibold text-gray-400">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-gray-800">
        {value || "Not provided"}
      </p>
    </div>
  </div>
);

/* Reusable Metric Card */
const MetricCard = ({ icon: Icon, label, value, unit }) => (
  <div className="rounded-xl border border-gray-100 bg-gray-50/70 p-4">
    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
      <Icon size={18} />
    </div>

    <p className="text-xs font-semibold text-gray-400">{label}</p>

    <p className="mt-1 break-words text-lg font-extrabold text-gray-900">
      {value}
      {unit && (
        <span className="ml-1 text-xs font-semibold text-gray-400">{unit}</span>
      )}
    </p>
  </div>
);

/* Reusable Prescription Section */
const PrescriptionSection = ({ icon: Icon, title, count, children }) => (
  <div>
    <div className="mb-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Icon size={17} className="text-emerald-600" />
        <h5 className="text-sm font-bold text-gray-800">{title}</h5>
      </div>

      {count !== undefined && (
        <span className="rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-500">
          {count}
        </span>
      )}
    </div>

    {children}
  </div>
);

/* Reusable Medicine Detail */
const MedicineDetail = ({ label, value }) => (
  <div>
    <p className="text-xs font-semibold text-gray-400">{label}</p>
    <p className="mt-1 break-words text-sm font-medium text-gray-700">
      {value || "Not specified"}
    </p>
  </div>
);

/* Empty State */
const EmptyState = ({ message }) => (
  <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/70 px-4 py-7 text-center">
    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-gray-400 shadow-sm">
      <FileText size={19} />
    </div>
    <p className="mt-3 text-sm text-gray-500">{message}</p>
  </div>
);

export default PrescriptionPreview;
