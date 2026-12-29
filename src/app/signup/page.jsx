"use client";

import Logo from "@/components/ui/Logo";
import GoogleSignIn from "@/components/auth/GoogleSignIn";
import React, { useState, useEffect } from "react";

import {
  UserCircle,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  MapPin,
  Pen,
  ShieldCheck,
  ArrowLeft,
  RefreshCw,
  PlusCircle,
} from "lucide-react";

import { useRouter } from "next/navigation";
import { signup, verifySignupOTP, resendSignupOTP } from "@/app/actions/auth";
import Link from "next/link";
import { BeatLoader } from "react-spinners";

// PASSWORD STRENGTH INDICATOR
const PasswordStrengthIndicator = ({ password }) => {
  const [strength, setStrength] = useState({
    score: 0,
    message: "",
    color: "bg-gray-200",
  });

  useEffect(() => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const strengthMap = {
      0: { message: "Very Weak", color: "bg-red-500" },
      1: { message: "Weak", color: "bg-orange-500" },
      2: { message: "Medium", color: "bg-yellow-500" },
      3: { message: "Strong", color: "bg-lime-500" },
      4: { message: "Very Strong", color: "bg-emerald-500" },
    };

    setStrength({
      score,
      ...strengthMap[score],
    });
  }, [password]);

  return (
    <div className="mt-2">
      <div className="flex gap-2 items-center mb-1">
        <div className="h-1 flex-1 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${strength.color} transition-all duration-300`}
            style={{ width: `${(strength.score / 4) * 100}%` }}
          />
        </div>

        <span className="text-sm text-gray-600">{strength.message}</span>
      </div>

      <div className="space-y-1 text-sm text-gray-500">
        {[
          [password.length >= 8, "Minimum 8 characters"],
          [/[A-Z]/.test(password), "At least one uppercase letter"],
          [/[0-9]/.test(password), "At least one number"],
          [/[^A-Za-z0-9]/.test(password), "At least one special character"],
        ].map(([valid, text]) => (
          <div key={text} className="flex items-center gap-1">
            {valid ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            ) : (
              <XCircle className="w-4 h-4 text-gray-400" />
            )}
            {text}
          </div>
        ))}
      </div>
    </div>
  );
};

// MAIN SIGNUP PAGE
const SignupPage = () => {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  const [step, setStep] = useState("signup");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNo: "",
    password: "",
    confirmPassword: "",
    clinicName: "",
    clinicAddress: {
      addressLine1: "",
      addressLine2: "",
      pincode: "",
      city: "",
      state: "",
    },
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [image, setImage] = useState(null);

  const [otp, setOtp] = useState("");
  const [resendTimer, setResendTimer] = useState(0);

  const inputClasses =
    "w-full px-4 py-3 border border-emerald-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]";

  const labelClasses =
    "block font-medium mb-1 text-gray-700 flex items-center gap-2 max-md:text-xs";

  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  // RESEND TIMER
  useEffect(() => {
    if (resendTimer <= 0) return;

    const timer = setTimeout(() => {
      setResendTimer((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [resendTimer]);

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("clinicAddress.")) {
      const addressField = name.split(".")[1];

      setFormData((prev) => ({
        ...prev,
        clinicAddress: {
          ...prev.clinicAddress,
          [addressField]: value,
        },
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SIGNUP
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      showMessage("Passwords do not match");
      return;
    }

    const password = formData.password;

    if (
      password.length < 8 ||
      !/[A-Z]/.test(password) ||
      !/[0-9]/.test(password) ||
      !/[^A-Za-z0-9]/.test(password)
    ) {
      showMessage("Please create a strong password meeting all requirements.");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const formDataToSend = new FormData();

      formDataToSend.append(
        "doctorName",
        `${formData.firstName} ${formData.lastName}`.trim(),
      );

      formDataToSend.append("email", formData.email.trim().toLowerCase());
      formDataToSend.append("phoneNo", formData.phoneNo);
      formDataToSend.append("password", formData.password);
      formDataToSend.append("clinicName", formData.clinicName);

      formDataToSend.append(
        "clinicAddress[addressLine1]",
        formData.clinicAddress.addressLine1,
      );

      formDataToSend.append(
        "clinicAddress[addressLine2]",
        formData.clinicAddress.addressLine2,
      );

      formDataToSend.append("clinicAddress[city]", formData.clinicAddress.city);

      formDataToSend.append(
        "clinicAddress[state]",
        formData.clinicAddress.state,
      );

      formDataToSend.append(
        "clinicAddress[pincode]",
        formData.clinicAddress.pincode,
      );

      if (image) {
        formDataToSend.append("signature", image);
      }

      const { data, error } = await signup(formDataToSend);

      if (error) {
        showMessage(error);
        return;
      }

      if (!data?.requiresVerification) {
        showMessage(
          "Registration response was incomplete. Please contact support.",
        );
        return;
      }

      // Move to OTP verification screen
      setStep("verify");
      setResendTimer(60);

      showMessage(
        data.message || "OTP sent successfully. Please verify your email.",
        "success",
      );
    } catch (error) {
      showMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // VERIFY SIGNUP OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      showMessage("Please enter the complete 6-digit OTP.");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const { data, error } = await verifySignupOTP({
        email: formData.email.trim().toLowerCase(),
        otp,
        password: formData.password,
      });

      if (error) {
        showMessage(error);
        return;
      }

      showMessage(data.message || "Account verified successfully!", "success");

      router.push("/create-prescription");
      router.refresh();
    } catch (error) {
      showMessage("OTP verification failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // RESEND SIGNUP OTP
  const handleResendOTP = async () => {
    if (resendTimer > 0 || isLoading) return;

    setIsLoading(true);
    setMessage("");

    try {
      const { data, error } = await resendSignupOTP({
        email: formData.email.trim().toLowerCase(),
      });

      if (error) {
        showMessage(error);
        return;
      }

      setOtp("");
      setResendTimer(60);

      showMessage(data.message || "A new OTP has been sent.", "success");
    } catch (error) {
      showMessage("Unable to resend OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // BACK TO SIGNUP
  const handleBack = () => {
    setStep("signup");
    setOtp("");
    setMessage("");
  };

  return (
    <div className="min-h-screen w-full bg-white relative overflow-hidden">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_0.95fr]">
        {/* LEFT BRANDING PANEL */}
        <div className="hidden lg:flex relative min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#064e3b] via-[#047857] to-[#10b981] p-12 xl:p-16 text-white">
          {/* Decorative background */}
          <div className="absolute inset-0 pointer-events-none opacity-10">
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[45px] border-white" />
            <div className="absolute -bottom-40 -left-24 h-[500px] w-[500px] rounded-full border-[55px] border-white" />
            <div className="absolute right-20 bottom-32 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
          </div>

          <div className="relative z-10">
            <Logo light />
          </div>

          <div className="relative z-10 max-w-xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-emerald-50 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              BUILT FOR HEALTHCARE PROFESSIONALS
            </div>

            <h1 className="text-4xl xl:text-5xl font-bold leading-[1.15] tracking-tight">
              Simplify your
              <br />
              practice. Focus on
              <br />
              <span className="text-emerald-200">what matters.</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-7 text-emerald-50/85">
              Join MedPuls and bring your patients, prescriptions and clinic
              management together in one simple workspace.
            </p>

            <div className="mt-10 overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-sm">
              <img
                src="/doc.png"
                alt="Doctor illustration"
                className="h-[260px] w-full object-contain"
              />
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-emerald-100/70">
            <span>© {new Date().getFullYear()} MedPuls</span>
            <span>Healthcare, made simpler.</span>
          </div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="h-screen min-h-0 overflow-y-auto overscroll-contain flex items-start justify-center px-5 py-8 sm:px-10 lg:px-12 xl:px-16">
          <div className="w-full max-w-xl">
            {/* Mobile logo */}
            <div className="mb-9 lg:hidden">
              <Logo />
            </div>

            <div className="mx-auto w-full">
              {step === "signup" ? (
                <>
                  {/* SIGNUP HEADING */}
                  <div className="mb-8">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                      <UserCircle className="h-6 w-6" />
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                      Create your account
                      <span className="text-emerald-600">.</span>
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      Join our network of healthcare professionals and simplify
                      your everyday practice.
                    </p>
                  </div>

                  {/* FORM MESSAGE */}
                  {message && (
                    <div
                      role="alert"
                      className={`mb-6 rounded-xl border px-4 py-3 text-sm font-medium ${
                        messageType === "success"
                          ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                          : "border-red-100 bg-red-50 text-red-600"
                      }`}
                    >
                      {message}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="w-full space-y-6">
                    {/* NAME */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className={labelClasses}>
                          <UserCircle className="h-4 w-4 text-emerald-600" />
                          First Name
                        </label>

                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          className={`${inputClasses} w-full rounded-xl border-slate-200 bg-slate-50/70 py-3.5 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                          placeholder="John"
                        />
                      </div>

                      <div>
                        <label htmlFor="lastName" className={labelClasses}>
                          <UserCircle className="h-4 w-4 text-emerald-600" />
                          Last Name
                        </label>

                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          className={`${inputClasses} w-full rounded-xl border-slate-200 bg-slate-50/70 py-3.5 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    {/* EMAIL AND PHONE */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className={labelClasses}>
                          <Mail className="h-4 w-4 text-emerald-600" />
                          Email Address
                        </label>

                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className={`${inputClasses} w-full rounded-xl border-slate-200 bg-slate-50/70 py-3.5 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                          placeholder="doctor@example.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="phoneNo" className={labelClasses}>
                          <Phone className="h-4 w-4 text-emerald-600" />
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          id="phoneNo"
                          name="phoneNo"
                          value={formData.phoneNo}
                          onChange={handleChange}
                          required
                          className={`${inputClasses} w-full rounded-xl border-slate-200 bg-slate-50/70 py-3.5 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                          placeholder="+91 9876543210"
                        />
                      </div>
                    </div>

                    {/* CLINIC NAME */}
                    <div>
                      <label htmlFor="clinicName" className={labelClasses}>
                        <PlusCircle className="h-4 w-4 text-emerald-600" />
                        Clinic Name
                      </label>

                      <input
                        type="text"
                        id="clinicName"
                        name="clinicName"
                        value={formData.clinicName}
                        onChange={handleChange}
                        required
                        className={`${inputClasses} w-full rounded-xl border-slate-200 bg-slate-50/70 py-3.5 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                        placeholder="ABC Clinic"
                      />
                    </div>

                    {/* CLINIC DETAILS */}
                    <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-5 sm:p-6">
                      <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-900">
                        <MapPin className="h-5 w-5 text-emerald-600" />
                        Clinic Details
                      </h3>

                      <div className="space-y-4">
                        <div>
                          <label
                            htmlFor="addressLine1"
                            className={labelClasses}
                          >
                            Address Line 1
                          </label>

                          <input
                            type="text"
                            id="addressLine1"
                            name="clinicAddress.addressLine1"
                            value={formData.clinicAddress.addressLine1}
                            onChange={handleChange}
                            className={`${inputClasses} w-full rounded-xl border-slate-200 bg-white py-3.5 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10`}
                            required
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="addressLine2"
                            className={labelClasses}
                          >
                            Address Line 2
                          </label>

                          <input
                            type="text"
                            id="addressLine2"
                            name="clinicAddress.addressLine2"
                            value={formData.clinicAddress.addressLine2}
                            onChange={handleChange}
                            className={`${inputClasses} w-full rounded-xl border-slate-200 bg-white py-3.5 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10`}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label htmlFor="city" className={labelClasses}>
                              City
                            </label>

                            <input
                              type="text"
                              id="city"
                              name="clinicAddress.city"
                              value={formData.clinicAddress.city}
                              onChange={handleChange}
                              className={`${inputClasses} w-full rounded-xl border-slate-200 bg-white py-3.5 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10`}
                              required
                            />
                          </div>

                          <div>
                            <label htmlFor="state" className={labelClasses}>
                              State
                            </label>

                            <input
                              type="text"
                              id="state"
                              name="clinicAddress.state"
                              value={formData.clinicAddress.state}
                              onChange={handleChange}
                              className={`${inputClasses} w-full rounded-xl border-slate-200 bg-white py-3.5 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10`}
                              required
                            />
                          </div>

                          <div>
                            <label htmlFor="pincode" className={labelClasses}>
                              Pincode
                            </label>

                            <input
                              type="text"
                              id="pincode"
                              name="clinicAddress.pincode"
                              value={formData.clinicAddress.pincode}
                              onChange={handleChange}
                              className={`${inputClasses} w-full rounded-xl border-slate-200 bg-white py-3.5 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10`}
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SIGNATURE */}
                    <div>
                      <label htmlFor="image" className={labelClasses}>
                        <Pen className="h-4 w-4 text-emerald-600" />
                        Add Signature
                      </label>

                      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-4 transition hover:border-emerald-400">
                        <input
                          type="file"
                          id="image"
                          accept="image/*"
                          onChange={(e) =>
                            setImage(e.target.files?.[0] || null)
                          }
                          className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-emerald-600 file:px-4 file:py-2.5 file:font-semibold file:text-white hover:file:bg-emerald-700"
                        />

                        {image && (
                          <p className="mt-3 text-sm font-medium text-emerald-700">
                            Selected: {image.name}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* PASSWORDS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="password" className={labelClasses}>
                          <Lock className="h-4 w-4 text-emerald-600" />
                          Password
                        </label>

                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className={`${inputClasses} w-full rounded-xl border-slate-200 bg-slate-50/70 py-3.5 pr-12 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                            placeholder="••••••••"
                          />

                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-emerald-600"
                          >
                            {showPassword ? (
                              <EyeOff className="h-5 w-5" />
                            ) : (
                              <Eye className="h-5 w-5" />
                            )}
                          </button>
                        </div>

                        <PasswordStrengthIndicator
                          password={formData.password}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="confirmPassword"
                          className={labelClasses}
                        >
                          <Lock className="h-4 w-4 text-emerald-600" />
                          Confirm Password
                        </label>

                        <div className="relative">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            className={`${inputClasses} w-full rounded-xl border-slate-200 bg-slate-50/70 py-3.5 pr-12 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                            placeholder="••••••••"
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                            }
                            aria-label={
                              showConfirmPassword
                                ? "Hide password"
                                : "Show password"
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-emerald-600"
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-5 w-5" />
                            ) : (
                              <Eye className="h-5 w-5" />
                            )}
                          </button>
                        </div>

                        {formData.confirmPassword &&
                          formData.password !== formData.confirmPassword && (
                            <p className="mt-2 text-sm font-medium text-red-500">
                              Passwords do not match
                            </p>
                          )}
                      </div>
                    </div>

                    {/* SUBMIT */}
                    <button
                      disabled={isLoading}
                      type="submit"
                      className="flex w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-4 font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                    >
                      {isLoading ? (
                        <BeatLoader color="white" size={10} />
                      ) : (
                        "Create Account & Verify Email"
                      )}
                    </button>

                    <p className="text-center text-sm text-slate-500">
                      Already a member?{" "}
                      <Link
                        href="/login"
                        className="font-bold text-emerald-700 transition hover:text-emerald-800"
                      >
                        Sign in
                      </Link>
                    </p>
                  </form>

                  <GoogleSignIn />
                </>
              ) : (
                /* OTP VERIFICATION SCREEN */
                <div className="flex min-h-[75vh] flex-col justify-center py-8">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="mb-10 flex w-fit items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-emerald-700"
                  >
                    <ArrowLeft size={18} />
                    Back to signup
                  </button>

                  <div className="mb-9 text-center">
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-600">
                      <ShieldCheck className="h-10 w-10" />
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                      Verify your email
                      <span className="text-emerald-600">.</span>
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      We've sent a 6-digit verification code to
                    </p>

                    <p className="mt-2 break-all font-semibold text-emerald-700">
                      {formData.email}
                    </p>
                  </div>

                  {message && (
                    <div
                      role="alert"
                      className={`mb-6 rounded-xl border px-4 py-3 text-center text-sm font-medium ${
                        messageType === "success"
                          ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                          : "border-red-100 bg-red-50 text-red-600"
                      }`}
                    >
                      {message}
                    </div>
                  )}

                  <form onSubmit={handleVerifyOTP} className="space-y-6">
                    <div>
                      <label htmlFor="otp" className={labelClasses}>
                        <Lock className="h-4 w-4 text-emerald-600" />
                        Enter Verification Code
                      </label>

                      <input
                        type="text"
                        id="otp"
                        value={otp}
                        onChange={(e) =>
                          setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                        }
                        required
                        maxLength={6}
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        placeholder="000000"
                        className={`${inputClasses} w-full rounded-xl border-slate-200 bg-slate-50/70 py-4 text-center text-3xl font-bold tracking-[0.6em] focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                      />

                      <p className="mt-3 text-xs leading-5 text-slate-400">
                        Enter the OTP sent to your registered email address.
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading || otp.length !== 6}
                      className="flex w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-4 font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                    >
                      {isLoading ? (
                        <BeatLoader color="white" size={10} />
                      ) : (
                        "Verify Email & Create Account"
                      )}
                    </button>
                  </form>

                  <div className="mt-8 flex flex-col items-center gap-4 border-t border-slate-100 pt-7">
                    <p className="text-sm text-slate-500">
                      Didn't receive the OTP?
                    </p>

                    <button
                      type="button"
                      onClick={handleResendOTP}
                      disabled={resendTimer > 0 || isLoading}
                      className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:text-slate-400"
                    >
                      <RefreshCw size={16} />

                      {resendTimer > 0
                        ? `Resend OTP in ${resendTimer}s`
                        : "Resend OTP"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom note */}
            <p className="mt-10 pb-4 text-center text-[11px] text-slate-400">
              Secure access to your MedPuls workspace.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
