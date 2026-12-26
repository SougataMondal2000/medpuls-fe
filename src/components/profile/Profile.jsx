"use client";

import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Building2,
  Eye,
  Users,
  FileText,
  Stethoscope,
  Pencil,
  GraduationCap,
  Loader2,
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
  calculateBMI,
  calculateBMIPosition,
  getBMIMessage,
} from "@/lib/bmiCalculator";
import PrescriptionPreview from "@/components/prescription/PrescriptionPreview";
import { getPatient } from "@/app/actions/patients";
import toast, { Toaster } from "react-hot-toast";
import DoctorProfileEditor from "./DoctorProfileEditor";

const Profile = ({ doctor = {}, patients = [] }) => {
  const [doctorData, setDoctorData] = useState(doctor);
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [editProfile, setEditProfile] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [loadingPatientId, setLoadingPatientId] = useState(null);
  const totalPatients = doctorData?.totalPatients ?? patients.length;
  const totalPrescriptions =
    doctorData?.totalPrescriptions ??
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

  const doctorName = doctorData?.doctorName || "Doctor";
  const initials = doctorName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <PageContainer>
      <Toaster position="bottom-right" reverseOrder={false} />

      <PageHeader
        breadcrumbs={[{ label: "My Profile" }]}
        icon={User}
        title="Doctor Profile"
        description="Manage your professional information and view your patients."
        badge="Professional Account"
      />

      <div className="space-y-6">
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
                {doctorData?.education?.length > 0 && (
                  <div className="mt-2 flex items-center gap-2 text-sm font-medium text-emerald-100">
                    <GraduationCap className="h-4 w-4 shrink-0" />
                    <span>
                      {doctorData.education
                        .map((item) => item.degree)
                        .filter(Boolean)
                        .join(" • ")}
                    </span>
                  </div>
                )}
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-white">
                  <Stethoscope className="h-4 w-4" />
                  {doctorData?.doctorType || "General Medicine"}
                </div>
              </div>

              <button
                onClick={() => setEditProfile(true)}
                className="flex items-center gap-2 self-start rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white sm:self-center"
              >
                <Pencil className="h-4 w-4 text-emerald-200" />
                <span className="font-medium">Edit Profile</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 p-6 sm:grid-cols-2 lg:grid-cols-3 sm:p-8">
            <ProfileInfo
              icon={Mail}
              label="Email Address"
              value={doctorData?.email}
            />

            <ProfileInfo
              icon={Phone}
              label="Phone Number"
              value={doctorData?.phoneNo}
            />

            <ProfileInfo
              icon={Building2}
              label="Specialty"
              value={doctorData?.doctorType || "General Medicine"}
            />
          </div>
        </section>

        {/* Overview Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard
            icon={Users}
            title="Total Patients"
            value={totalPatients}
            description="Patients registered"
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
          />

          <StatCard
            icon={FileText}
            title="Total Prescriptions"
            value={totalPrescriptions}
            description="Prescriptions recorded"
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
          />
        </section>

        <DataTable
          title="Patient List"
          description="View patient details and their prescription history."
          columns={patientColumns((patient) => (
            <ActionButton
              title="View prescriptions"
              onClick={() => handlePreviewPrescription(patient._id)}
              disabled={loadingPatientId === patient._id}
              color="emerald"
            >
              {loadingPatientId === patient._id ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Eye size={16} />
              )}
            </ActionButton>
          ))}
          rows={patients}
          getSearchValues={getPatientSearchValues}
          searchPlaceholder="Search by name, phone, email..."
          itemLabel="patients"
          emptyIcon={Users}
          emptyDescription="Registered patients will appear here."
        />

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
        {/* Doctor Profile Editor */}
        {editProfile && (
          <DoctorProfileEditor
            doctor={doctorData}
            onClose={() => setEditProfile(false)}
            onUpdated={(updatedDoctor) => {
              setDoctorData(updatedDoctor);
            }}
          />
        )}
      </div>
    </PageContainer>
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

export default Profile;
