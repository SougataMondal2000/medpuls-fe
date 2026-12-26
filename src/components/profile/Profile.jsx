"use client";

import React, { useMemo, useState } from "react";
import {
  User,
  Mail,
  Phone,
  Building2,
  Eye,
  Search,
  Users,
  FileText,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Activity,
  CalendarDays,
  RefreshCw,
} from "lucide-react";
import {
  calculateBMI,
  calculateBMIPosition,
  getBMIMessage,
} from "@/lib/bmiCalculator";
import PrescriptionPreview from "@/components/prescription/PrescriptionPreview";
import { getPatient } from "@/app/actions/patients";
import toast, { Toaster } from "react-hot-toast";
import { BeatLoader } from "react-spinners";

const ITEMS_PER_PAGE = 10;

const Profile = ({ doctor = {}, patients = [] }) => {
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loadingPatientId, setLoadingPatientId] = useState(null);

  const filteredPatients = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return patients;

    return patients.filter((patient) =>
      [patient?.name, patient?.phone, patient?.mail, patient?.sex, patient?.age]
        .filter((value) => value != null)
        .some((value) => String(value).toLowerCase().includes(term)),
    );
  }, [patients, searchTerm]);

  const totalPages = Math.ceil(filteredPatients.length / ITEMS_PER_PAGE);

  const paginatedPatients = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredPatients.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPatients, currentPage]);

  const startRecord =
    filteredPatients.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;

  const endRecord = Math.min(
    currentPage * ITEMS_PER_PAGE,
    filteredPatients.length,
  );

  const totalPatients = doctor?.totalPatients ?? patients.length;
  const totalPrescriptions =
    doctor?.totalPrescriptions ??
    patients.reduce(
      (total, patient) => total + (patient?.previousPrescriptions?.length || 0),
      0,
    );

  const handlePreviewPrescription = async (patientId) => {
    setLoadingPatientId(patientId);

    try {
      const { data: patient, error } = await getPatient(patientId);

      if (error) throw new Error(error);

      if (patient?.previousPrescriptions?.length > 0) {
        setSelectedPrescription(patient);
        setShowPreview(true);
      } else {
        toast("No prescriptions found for this patient", {
          icon: "ℹ️",
        });
      }
    } catch (error) {
      console.error("Error fetching prescription:", error);
      toast.error(error?.message || "Unable to load prescriptions");
    } finally {
      setLoadingPatientId(null);
    }
  };

  const doctorName = doctor?.doctorName || "Doctor";
  const initials = doctorName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50/70 px-4 py-6 sm:px-6 lg:px-8">
      <Toaster position="bottom-right" reverseOrder={false} />

      <div className="mx-auto max-w-7xl space-y-6">
        {/* Page Heading */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            MedPuls / Profile
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Doctor Profile
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your professional information and view your patients.
          </p>
        </div>

        {/* Doctor Profile Card */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="relative overflow-hidden bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-600 px-6 py-8 sm:px-8">
            <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border-[35px] border-white/5" />
            <div className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full border-[35px] border-white/5" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-2xl font-bold text-white shadow-lg">
                {initials || "DR"}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-emerald-100">
                  Medical Professional
                </p>

                <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                  {doctorName}
                </h2>

                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-white">
                  <Stethoscope className="h-4 w-4" />
                  {doctor?.specialty || "General Medicine"}
                </div>
              </div>

              <div className="flex items-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white sm:self-center">
                <Activity className="h-4 w-4 text-emerald-200" />
                <span className="font-medium">Doctor Account</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 lg:grid-cols-3 sm:p-8">
            <ProfileInfo
              icon={Mail}
              label="Email Address"
              value={doctor?.email}
            />

            <ProfileInfo
              icon={Phone}
              label="Phone Number"
              value={doctor?.phoneNo}
            />

            <ProfileInfo
              icon={Building2}
              label="Specialty"
              value={doctor?.specialty || "General Medicine"}
            />
          </div>
        </section>

        {/* Overview Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard
            icon={Users}
            label="Total Patients"
            value={totalPatients}
            description="Patients registered"
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
          />

          <StatCard
            icon={FileText}
            label="Total Prescriptions"
            value={totalPrescriptions}
            description="Prescriptions recorded"
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
          />
        </section>

        {/* Patient Management */}
        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
                <Users className="h-5 w-5 text-emerald-600" />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900">Patient List</h2>
                <p className="text-xs text-gray-500">
                  View patient details and their prescription history.
                </p>
              </div>
            </div>

            <div className="text-sm text-gray-500">
              <span className="font-semibold text-gray-800">
                {filteredPatients.length}
              </span>{" "}
              {filteredPatients.length === 1 ? "patient" : "patients"} found
            </div>
          </div>

          {/* Search */}
          <div className="border-b border-gray-100 p-5 sm:px-7">
            <div className="relative max-w-md">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by patient name, phone, age..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px]">
              <thead>
                <tr className="bg-gray-50/80">
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Patient
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Age / Sex
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Phone
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Prescriptions
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {paginatedPatients.length > 0 ? (
                  paginatedPatients.map((patient, index) => {
                    const prescriptionCount =
                      patient?.previousPrescriptions?.length || 0;

                    const patientInitial =
                      patient?.name?.charAt(0)?.toUpperCase() || "P";

                    const isLoading = loadingPatientId === patient?._id;

                    return (
                      <tr
                        key={patient?._id || index}
                        className="transition-colors hover:bg-emerald-50/30"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm font-bold text-emerald-700">
                              {patientInitial}
                            </div>

                            <div>
                              <p className="font-semibold text-gray-800">
                                {patient?.name || "Unnamed Patient"}
                              </p>
                              <p className="mt-0.5 text-xs text-gray-400">
                                Patient #
                                {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-gray-800">
                            {patient?.age ?? "—"} years
                          </p>
                          <p className="mt-0.5 text-xs text-gray-400">
                            {patient?.sex || "Not specified"}
                          </p>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="h-4 w-4 text-gray-400" />
                            {patient?.phone || "Not provided"}
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                              prescriptionCount > 0
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            <FileText className="h-3.5 w-3.5" />
                            {prescriptionCount}{" "}
                            {prescriptionCount === 1
                              ? "Prescription"
                              : "Prescriptions"}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-right">
                          <button
                            type="button"
                            disabled={isLoading || prescriptionCount === 0}
                            onClick={() =>
                              handlePreviewPrescription(patient?._id)
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700 transition hover:border-emerald-200 hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            {isLoading ? (
                              <BeatLoader color="#059669" size={6} />
                            ) : (
                              <>
                                <Eye className="h-4 w-4" />
                                Preview
                              </>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-16 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100">
                        <Users className="h-7 w-7 text-gray-400" />
                      </div>

                      <h3 className="mt-4 font-semibold text-gray-800">
                        {searchTerm
                          ? "No matching patients"
                          : "No patients found"}
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        {searchTerm
                          ? "Try searching with another name or phone number."
                          : "Your registered patients will appear here."}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredPatients.length > 0 && (
            <div className="flex flex-col gap-4 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <p className="text-xs text-gray-500">
                Showing{" "}
                <span className="font-semibold text-gray-800">
                  {startRecord}–{endRecord}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-gray-800">
                  {filteredPatients.length}
                </span>{" "}
                patients
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      type="button"
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`h-9 min-w-9 rounded-lg px-3 text-xs font-semibold transition ${
                        currentPage === page
                          ? "bg-emerald-600 text-white shadow-sm"
                          : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {page}
                    </button>
                  ),
                )}

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Prescription Preview */}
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
    </div>
  );
};

/* Reusable Components */

const ProfileInfo = ({ icon: Icon, label, value }) => (
  <div className="flex min-w-0 items-start gap-3">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
      <Icon className="h-5 w-5 text-emerald-600" />
    </div>

    <div className="min-w-0">
      <p className="text-xs font-medium text-gray-400">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-gray-800">
        {value || "Not provided"}
      </p>
    </div>
  </div>
);

const StatCard = ({
  icon: Icon,
  label,
  value,
  description,
  iconBg,
  iconColor,
}) => (
  <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
          {value}
        </p>
        <p className="mt-1 text-xs text-gray-400">{description}</p>
      </div>

      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconBg}`}
      >
        <Icon className={`h-6 w-6 ${iconColor}`} />
      </div>
    </div>
  </div>
);

export default Profile;
