"use client";

import React, { useMemo, useState } from "react";
import {
  Plus,
  Trash2,
  UserPlus,
  MapPin,
  Phone,
  Mail,
  User,
  Heart,
  Ruler,
  Weight,
  Activity,
  HeartPulse,
  ClipboardPlus,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  calculateBMI,
  calculateBMIPosition,
  getBMIMessage,
} from "@/lib/bmiCalculator";
import { BeatLoader } from "react-spinners";
import { createPatient } from "@/app/actions/patients";

const initialFormData = {
  name: "",
  address: {
    addressLine1: "",
    addressLine2: "",
    pincode: "",
    city: "",
    state: "",
  },
  age: "",
  sex: "",
  phone: "",
  mail: "",
  guardianName: "",
  height: "",
  weight: "",
  pulse: "",
  bp: "",
  medicalHistory: [""],
};

const PatientRegistrationForm = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({
    type: "",
    content: "",
  });

  const inputClasses =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10";

  const labelClasses = "mb-2 block text-sm font-semibold text-gray-700";

  const sectionClasses =
    "rounded-2xl border border-gray-100 bg-white p-5 sm:p-7 shadow-sm";

  const sectionHeadingClasses =
    "flex items-center gap-3 text-lg font-bold text-gray-900";

  const bmi = useMemo(() => {
    if (
      !formData.height ||
      !formData.weight ||
      Number(formData.height) <= 0 ||
      Number(formData.weight) <= 0
    ) {
      return null;
    }

    return calculateBMI(formData.height, formData.weight);
  }, [formData.height, formData.weight]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("address.")) {
      const addressField = name.split(".")[1];

      setFormData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [addressField]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleMedicalHistoryChange = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      medicalHistory: prev.medicalHistory.map((item, i) =>
        i === index ? value : item,
      ),
    }));
  };

  const addMedicalHistoryField = () => {
    setFormData((prev) => ({
      ...prev,
      medicalHistory: [...prev.medicalHistory, ""],
    }));
  };

  const removeMedicalHistoryField = (index) => {
    setFormData((prev) => ({
      ...prev,
      medicalHistory:
        prev.medicalHistory.length > 1
          ? prev.medicalHistory.filter((_, i) => i !== index)
          : [""],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage({ type: "", content: "" });

    try {
      const { error } = await createPatient(formData);

      if (error) {
        setMessage({
          type: "error",
          content: error,
        });
        return;
      }

      setMessage({
        type: "success",
        content: "Patient registered successfully!",
      });

      setFormData({
        ...initialFormData,
        address: { ...initialFormData.address },
        medicalHistory: [""],
      });

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      setMessage({
        type: "error",
        content: "An error occurred while registering patient.",
      });
    } finally {
      setLoading(false);
    }
  };

  const FormSection = ({ icon: Icon, title, description, children }) => (
    <section className={sectionClasses}>
      <div className="mb-6 flex items-start gap-3 border-b border-gray-100 pb-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <Icon size={21} />
        </div>

        <div>
          <h2 className="text-base font-bold text-gray-900 sm:text-lg">
            {title}
          </h2>
          <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>
      </div>

      {children}
    </section>
  );

  const Field = ({ label, name, children, required = false }) => (
    <div>
      <label htmlFor={name} className={labelClasses}>
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {children}
    </div>
  );

  const bmiPosition =
    bmi !== null
      ? Math.max(0, Math.min(100, Number(calculateBMIPosition(bmi))))
      : 0;

  return (
    <div className="min-h-screen bg-[#f7faf8] px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-2 text-sm text-gray-400">
            <span>Patients</span>
            <ArrowRight size={14} />
            <span className="font-semibold text-emerald-600">
              New Registration
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20">
                  <UserPlus size={24} />
                </div>

                <div>
                  <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                    Register New Patient
                  </h1>
                  <p className="mt-1 text-sm text-gray-500">
                    Create a patient profile and record essential health
                    details.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3">
              <ShieldCheck size={18} className="text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-700">
                Secure Patient Registration
              </span>
            </div>
          </div>
        </div>

        {/* Notifications */}
        {message.content && (
          <div
            role="alert"
            className={`mb-6 flex items-start gap-3 rounded-xl border p-4 ${
              message.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {message.type === "success" ? (
              <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
            ) : (
              <AlertCircle size={20} className="mt-0.5 shrink-0" />
            )}

            <p className="flex-1 text-sm font-medium">{message.content}</p>

            <button
              type="button"
              onClick={() => setMessage({ type: "", content: "" })}
              className="rounded-lg p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100"
              aria-label="Dismiss notification"
            >
              <X size={17} />
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <FormSection
            icon={User}
            title="Personal Information"
            description="Basic details to identify and register the patient."
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Full Name" name="name" required>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Enter patient's full name"
                  required
                />
              </Field>

              <Field label="Age" name="age" required>
                <div className="relative">
                  <input
                    type="number"
                    id="age"
                    name="age"
                    min="0"
                    max="150"
                    value={formData.age}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="Enter age"
                    required
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400">
                    Years
                  </span>
                </div>
              </Field>

              <Field label="Sex" name="sex" required>
                <select
                  id="sex"
                  name="sex"
                  value={formData.sex}
                  onChange={handleChange}
                  className={inputClasses}
                  required
                >
                  <option value="">Select sex</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </Field>

              <Field label="Guardian Name" name="guardianName">
                <input
                  type="text"
                  id="guardianName"
                  name="guardianName"
                  value={formData.guardianName}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Enter guardian name (optional)"
                />
              </Field>
            </div>
          </FormSection>

          {/* Contact Information */}
          <FormSection
            icon={Phone}
            title="Contact Information"
            description="Contact details for communication and follow-ups."
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Phone Number" name="phone" required>
                <div className="relative">
                  <Phone
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`${inputClasses} pl-11`}
                    placeholder="Enter phone number"
                    required
                  />
                </div>
              </Field>

              <Field label="Email Address" name="mail">
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="email"
                    id="mail"
                    name="mail"
                    value={formData.mail}
                    onChange={handleChange}
                    className={`${inputClasses} pl-11`}
                    placeholder="patient@example.com"
                  />
                </div>
              </Field>
            </div>
          </FormSection>

          {/* Address Details */}
          <FormSection
            icon={MapPin}
            title="Address Details"
            description="Patient's residential or correspondence address."
          >
            <div className="space-y-5">
              <Field label="Address Line 1" name="addressLine1">
                <input
                  type="text"
                  id="addressLine1"
                  name="address.addressLine1"
                  value={formData.address.addressLine1}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="House number, street, locality"
                />
              </Field>

              <Field label="Address Line 2" name="addressLine2">
                <input
                  type="text"
                  id="addressLine2"
                  name="address.addressLine2"
                  value={formData.address.addressLine2}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Landmark, apartment, area (optional)"
                />
              </Field>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <Field label="City" name="city">
                  <input
                    type="text"
                    id="city"
                    name="address.city"
                    value={formData.address.city}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="City"
                  />
                </Field>

                <Field label="State" name="state">
                  <input
                    type="text"
                    id="state"
                    name="address.state"
                    value={formData.address.state}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="State"
                  />
                </Field>

                <Field label="Pincode" name="pincode">
                  <input
                    type="text"
                    id="pincode"
                    name="address.pincode"
                    value={formData.address.pincode}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="Postal code"
                  />
                </Field>
              </div>
            </div>
          </FormSection>

          {/* Medical Information */}
          <FormSection
            icon={HeartPulse}
            title="Medical Information"
            description="Record the patient's physical measurements and vital signs."
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Height" name="height">
                <div className="relative">
                  <Ruler
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="number"
                    id="height"
                    name="height"
                    min="0"
                    step="0.1"
                    value={formData.height}
                    onChange={handleChange}
                    className={`${inputClasses} pl-11 pr-14`}
                    placeholder="Enter height"
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400">
                    cm
                  </span>
                </div>
              </Field>

              <Field label="Weight" name="weight">
                <div className="relative">
                  <Weight
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="number"
                    id="weight"
                    name="weight"
                    min="0"
                    step="0.1"
                    value={formData.weight}
                    onChange={handleChange}
                    className={`${inputClasses} pl-11 pr-14`}
                    placeholder="Enter weight"
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400">
                    kg
                  </span>
                </div>
              </Field>

              {/* BMI Calculator */}
              {bmi !== null && (
                <div className="md:col-span-2 rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-5 sm:p-6">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Activity size={19} className="text-emerald-600" />
                        <h3 className="font-bold text-gray-900">
                          BMI Overview
                        </h3>
                      </div>
                      <p className="mt-1 text-xs text-gray-500">
                        Calculated from the entered height and weight.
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

                  <div className="flex justify-between gap-1 text-[10px] font-medium text-gray-500 sm:text-xs">
                    <span>Underweight</span>
                    <span>Normal</span>
                    <span>Overweight</span>
                    <span>Obese</span>
                    <span>Severe</span>
                  </div>

                  <div className="mt-5 rounded-xl border border-emerald-100 bg-white p-4">
                    <p className="text-sm leading-relaxed text-gray-600">
                      {getBMIMessage(bmi)}
                    </p>
                  </div>

                  <p className="mt-3 text-xs text-gray-400">
                    BMI is a screening measure and should be interpreted in
                    clinical context.
                  </p>
                </div>
              )}

              <Field label="Pulse Rate" name="pulse">
                <div className="relative">
                  <Activity
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    id="pulse"
                    name="pulse"
                    value={formData.pulse}
                    onChange={handleChange}
                    className={`${inputClasses} pl-11 pr-16`}
                    placeholder="e.g. 72"
                  />
                  <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400">
                    bpm
                  </span>
                </div>
              </Field>

              <Field label="Blood Pressure" name="bp">
                <div className="relative">
                  <HeartPulse
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    id="bp"
                    name="bp"
                    value={formData.bp}
                    onChange={handleChange}
                    className={`${inputClasses} pl-11`}
                    placeholder="e.g. 120/80"
                  />
                </div>
              </Field>
            </div>
          </FormSection>

          {/* Medical History */}
          <FormSection
            icon={ClipboardPlus}
            title="Medical History"
            description="Add existing medical conditions or relevant patient history."
          >
            <div className="space-y-3">
              {formData.medicalHistory.map((history, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-sm font-bold text-gray-500">
                    {index + 1}
                  </div>

                  <input
                    type="text"
                    value={history}
                    onChange={(e) =>
                      handleMedicalHistoryChange(index, e.target.value)
                    }
                    className={inputClasses}
                    placeholder="Enter medical condition or history"
                    aria-label={`Medical history item ${index + 1}`}
                  />

                  <button
                    type="button"
                    onClick={() => removeMedicalHistoryField(index)}
                    disabled={formData.medicalHistory.length === 1}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-30"
                    aria-label={`Remove medical history item ${index + 1}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addMedicalHistoryField}
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-dashed border-emerald-300 bg-emerald-50/50 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:border-emerald-500 hover:bg-emerald-50"
            >
              <Plus size={17} />
              Add Medical History
            </button>
          </FormSection>

          {/* Submit */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-bold text-gray-900">
                  Ready to register this patient?
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Please review the details before submitting.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {loading ? (
                  <BeatLoader
                    color="#ffffff"
                    loading={loading}
                    size={9}
                    aria-label="Registering patient"
                  />
                ) : (
                  <>
                    <UserPlus size={19} />
                    Register Patient
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-gray-100 pt-4 text-xs text-gray-400">
              <ShieldCheck size={15} className="text-emerald-600" />
              Patient information should be handled securely and accessed only
              by authorized personnel.
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PatientRegistrationForm;
