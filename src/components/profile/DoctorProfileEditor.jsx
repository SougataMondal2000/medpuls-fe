"use client";

import { useEffect, useState } from "react";
import {
  X,
  UserRound,
  Mail,
  Phone,
  Stethoscope,
  Building2,
  MapPin,
  GraduationCap,
  Award,
  FileBadge,
  Plus,
  Trash2,
  Loader2,
  Save,
  CalendarDays,
} from "lucide-react";
import { updateDoctorProfile } from "@/app/actions/auth";

const doctorTypes = [
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Dentist",
  "Pediatrician",
  "Gynecologist",
  "Orthopedic Surgeon",
  "Neurologist",
  "Psychiatrist",
  "Ophthalmologist",
  "ENT Specialist",
  "Urologist",
  "Oncologist",
  "Gastroenterologist",
  "Endocrinologist",
  "Pulmonologist",
  "Nephrologist",
  "Radiologist",
  "Pathologist",
  "Surgeon",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10";

const labelClass = "mb-2 block text-sm font-semibold text-slate-700";

const getInitialForm = (doctor = {}) => ({
  doctorName: doctor.doctorName || "",
  doctorType: doctor.doctorType || doctor.specialty || "",
  clinicName: doctor.clinicName || "",
  clinicAddress: {
    addressLine1: doctor.clinicAddress?.addressLine1 || "",
    addressLine2: doctor.clinicAddress?.addressLine2 || "",
    city: doctor.clinicAddress?.city || "",
    state: doctor.clinicAddress?.state || "",
    pincode: doctor.clinicAddress?.pincode || "",
  },
  education: (doctor.education || []).map((item) => ({
    degree: item.degree || "",
    institution: item.institution || "",
    specialization: item.specialization || "",
    passingYear: item.passingYear || "",
  })),
  awards: (doctor.awards || []).map((item) => ({
    title: item.title || "",
    organization: item.organization || "",
    year: item.year || "",
    description: item.description || "",
  })),
  certificates: (doctor.certificates || []).map((item) => ({
    certificateName: item.certificateName || "",
    issuingOrganization: item.issuingOrganization || "",
    issueDate: item.issueDate ? String(item.issueDate).slice(0, 10) : "",
    expiryDate: item.expiryDate ? String(item.expiryDate).slice(0, 10) : "",
    certificateUrl: item.certificateUrl || "",
  })),
});

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
        <Icon size={19} />
      </div>
      <div>
        <h3 className="font-bold text-slate-800">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
    </div>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <div className={className}>
      <label className={labelClass}>{label}</label>
      {children}
    </div>
  );
}

function ReadOnlyField({ label, value, icon: Icon }) {
  return (
    <Field label={label}>
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
        <Icon size={17} className="shrink-0 text-slate-400" />
        <span className="min-w-0 flex-1 truncate text-sm text-slate-600">
          {value || "Not provided"}
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
          Locked
        </span>
      </div>
    </Field>
  );
}

function AddButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100"
    >
      <Plus size={15} />
      {children}
    </button>
  );
}

function RemoveButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
      title="Remove"
    >
      <Trash2 size={16} />
    </button>
  );
}

export default function DoctorProfileEditor({
  doctor = {},
  onClose,
  onUpdated,
}) {
  const [formData, setFormData] = useState(() => getInitialForm(doctor));
  console.log("DoctorProfileEditor - Initial Form Data:", formData);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    setFormData(getInitialForm(doctor));
  }, [doctor]);

  // Close the modal using Escape.
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !isSaving) {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSaving, onClose]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    if (name.startsWith("clinicAddress.")) {
      const field = name.split(".")[1];

      setFormData((prev) => ({
        ...prev,
        clinicAddress: {
          ...prev.clinicAddress,
          [field]: value,
        },
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const updateArrayItem = (arrayName, index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [arrayName]: prev[arrayName].map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const addArrayItem = (arrayName, item) => {
    setFormData((prev) => ({
      ...prev,
      [arrayName]: [...prev[arrayName], item],
    }));
  };

  const removeArrayItem = (arrayName, index) => {
    setFormData((prev) => ({
      ...prev,
      [arrayName]: prev[arrayName].filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!formData.doctorName.trim()) {
      setMessageType("error");
      setMessage("Please enter your name.");
      return;
    }

    if (!formData.doctorType) {
      setMessageType("error");
      setMessage("Please select your doctor type.");
      return;
    }

    if (!doctor?._id) {
      setMessageType("error");
      setMessage("Doctor ID is missing.");
      return;
    }

    const payload = {
      doctorName: formData.doctorName.trim(),
      doctorType: formData.doctorType,
      clinicName: formData.clinicName.trim(),
      clinicAddress: formData.clinicAddress,
      education: formData.education,
      awards: formData.awards,
      certificates: formData.certificates,
    };

    setIsSaving(true);
    console.log("Submitting payload:", payload);
    try {
      const result = await updateDoctorProfile(doctor._id, payload);
      if (result.error) {
        throw new Error(result.error);
      }

      const updatedProfile = result.data?.profile;

      if (!updatedProfile) {
        throw new Error(
          "Profile updated, but updated doctor data was not returned.",
        );
      }

      onUpdated?.(updatedProfile);
      onClose?.();
    } catch (error) {
      setMessageType("error");
      setMessage(error.message || "Something went wrong.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSaving) {
          onClose?.();
        }
      }}
    >
      <div className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:rounded-3xl">
        {/* Modal Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-100 p-2.5 text-emerald-700">
              <UserRound size={22} />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Edit Doctor Profile
              </h2>
              <p className="text-xs text-slate-500">
                Update your professional and clinic information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X size={21} />
          </button>
        </div>

        {/* Scrollable Form */}
        <form
          onSubmit={handleSubmit}
          className="min-h-0 flex-1 overflow-y-auto"
        >
          <div className="space-y-8 p-5 sm:p-7">
            {/* Personal Information */}
            <section>
              <SectionHeading
                icon={UserRound}
                title="Personal Information"
                description="Your basic professional details"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Doctor Name">
                  <input
                    name="doctorName"
                    value={formData.doctorName}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter your full name"
                    required
                  />
                </Field>

                <Field label="Doctor Type">
                  <select
                    name="doctorType"
                    value={formData.doctorType}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >
                    <option value="">Select your specialization</option>
                    {doctorTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>

                <ReadOnlyField
                  label="Email Address"
                  value={doctor.email}
                  icon={Mail}
                />

                <ReadOnlyField
                  label="Phone Number"
                  value={doctor.phoneNo}
                  icon={Phone}
                />
              </div>

              <p className="mt-3 text-xs text-slate-400">
                Email and phone number cannot be changed from this page.
              </p>
            </section>

            <div className="border-t border-slate-100" />

            {/* Clinic Details */}
            <section>
              <SectionHeading
                icon={Building2}
                title="Clinic Information"
                description="Your clinic name and registered address"
              />

              <div className="space-y-5">
                <Field label="Clinic Name">
                  <input
                    name="clinicName"
                    value={formData.clinicName}
                    onChange={handleChange}
                    className={inputClass}
                    placeholder="Enter clinic name"
                  />
                </Field>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Address Line 1">
                    <input
                      name="clinicAddress.addressLine1"
                      value={formData.clinicAddress.addressLine1}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Building, street, area"
                    />
                  </Field>

                  <Field label="Address Line 2">
                    <input
                      name="clinicAddress.addressLine2"
                      value={formData.clinicAddress.addressLine2}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Landmark (optional)"
                    />
                  </Field>

                  <Field label="City">
                    <input
                      name="clinicAddress.city"
                      value={formData.clinicAddress.city}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="City"
                    />
                  </Field>

                  <Field label="State">
                    <input
                      name="clinicAddress.state"
                      value={formData.clinicAddress.state}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="State"
                    />
                  </Field>

                  <Field label="Pincode">
                    <input
                      name="clinicAddress.pincode"
                      value={formData.clinicAddress.pincode}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="Pincode"
                    />
                  </Field>
                </div>
              </div>
            </section>

            <div className="border-t border-slate-100" />

            {/* Education */}
            <section>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SectionHeading
                  icon={GraduationCap}
                  title="Education"
                  description="Your academic qualifications"
                />

                <AddButton
                  onClick={() =>
                    addArrayItem("education", {
                      degree: "",
                      institution: "",
                      specialization: "",
                      passingYear: "",
                    })
                  }
                >
                  Add Education
                </AddButton>
              </div>

              {formData.education.length === 0 && (
                <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                  No education details added yet.
                </p>
              )}

              <div className="space-y-4">
                {formData.education.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-700">
                        Qualification {index + 1}
                      </span>
                      <RemoveButton
                        onClick={() => removeArrayItem("education", index)}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        ["degree", "Degree", "e.g. MBBS"],
                        ["institution", "Institution", "University / College"],
                        ["specialization", "Specialization", "Specialization"],
                        ["passingYear", "Passing Year", "e.g. 2020"],
                      ].map(([field, label, placeholder]) => (
                        <Field key={field} label={label}>
                          <input
                            value={item[field]}
                            onChange={(e) =>
                              updateArrayItem(
                                "education",
                                index,
                                field,
                                e.target.value,
                              )
                            }
                            className={inputClass}
                            placeholder={placeholder}
                          />
                        </Field>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="border-t border-slate-100" />

            {/* Awards */}
            <section>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SectionHeading
                  icon={Award}
                  title="Awards & Recognition"
                  description="Professional achievements and recognitions"
                />

                <AddButton
                  onClick={() =>
                    addArrayItem("awards", {
                      title: "",
                      organization: "",
                      year: "",
                      description: "",
                    })
                  }
                >
                  Add Award
                </AddButton>
              </div>

              {formData.awards.length === 0 && (
                <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                  No awards added yet.
                </p>
              )}

              <div className="space-y-4">
                {formData.awards.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-700">
                        Award {index + 1}
                      </span>
                      <RemoveButton
                        onClick={() => removeArrayItem("awards", index)}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Award Title">
                        <input
                          value={item.title}
                          onChange={(e) =>
                            updateArrayItem(
                              "awards",
                              index,
                              "title",
                              e.target.value,
                            )
                          }
                          className={inputClass}
                          placeholder="Award title"
                        />
                      </Field>

                      <Field label="Organization">
                        <input
                          value={item.organization}
                          onChange={(e) =>
                            updateArrayItem(
                              "awards",
                              index,
                              "organization",
                              e.target.value,
                            )
                          }
                          className={inputClass}
                          placeholder="Awarding organization"
                        />
                      </Field>

                      <Field label="Year">
                        <input
                          value={item.year}
                          onChange={(e) =>
                            updateArrayItem(
                              "awards",
                              index,
                              "year",
                              e.target.value,
                            )
                          }
                          className={inputClass}
                          placeholder="e.g. 2024"
                        />
                      </Field>

                      <Field label="Description">
                        <input
                          value={item.description}
                          onChange={(e) =>
                            updateArrayItem(
                              "awards",
                              index,
                              "description",
                              e.target.value,
                            )
                          }
                          className={inputClass}
                          placeholder="Short description"
                        />
                      </Field>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="border-t border-slate-100" />

            {/* Certificates */}
            <section>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <SectionHeading
                  icon={FileBadge}
                  title="Certificates"
                  description="Add your professional certifications"
                />

                <AddButton
                  onClick={() =>
                    addArrayItem("certificates", {
                      certificateName: "",
                      issuingOrganization: "",
                      issueDate: "",
                      expiryDate: "",
                      certificateUrl: "",
                    })
                  }
                >
                  Add Certificate
                </AddButton>
              </div>

              {formData.certificates.length === 0 && (
                <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                  No certificates added yet.
                </p>
              )}

              <div className="space-y-4">
                {formData.certificates.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-700">
                        Certificate {index + 1}
                      </span>
                      <RemoveButton
                        onClick={() => removeArrayItem("certificates", index)}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Certificate Name">
                        <input
                          value={item.certificateName}
                          onChange={(e) =>
                            updateArrayItem(
                              "certificates",
                              index,
                              "certificateName",
                              e.target.value,
                            )
                          }
                          className={inputClass}
                          placeholder="Certificate name"
                        />
                      </Field>

                      <Field label="Issuing Organization">
                        <input
                          value={item.issuingOrganization}
                          onChange={(e) =>
                            updateArrayItem(
                              "certificates",
                              index,
                              "issuingOrganization",
                              e.target.value,
                            )
                          }
                          className={inputClass}
                          placeholder="Organization"
                        />
                      </Field>

                      <Field label="Issue Date">
                        <input
                          type="date"
                          value={item.issueDate}
                          onChange={(e) =>
                            updateArrayItem(
                              "certificates",
                              index,
                              "issueDate",
                              e.target.value,
                            )
                          }
                          className={inputClass}
                        />
                      </Field>

                      <Field label="Expiry Date">
                        <input
                          type="date"
                          value={item.expiryDate}
                          onChange={(e) =>
                            updateArrayItem(
                              "certificates",
                              index,
                              "expiryDate",
                              e.target.value,
                            )
                          }
                          className={inputClass}
                        />
                      </Field>

                      <Field label="Certificate URL" className="sm:col-span-2">
                        <input
                          type="url"
                          value={item.certificateUrl}
                          onChange={(e) =>
                            updateArrayItem(
                              "certificates",
                              index,
                              "certificateUrl",
                              e.target.value,
                            )
                          }
                          className={inputClass}
                          placeholder="https://..."
                        />
                      </Field>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {message && (
              <div
                className={`rounded-xl px-4 py-3 text-sm font-medium ${
                  messageType === "success"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {message}
              </div>
            )}
          </div>

          {/* Sticky Footer */}
          <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t border-slate-100 bg-white px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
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
                  Saving Changes...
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
  );
}
