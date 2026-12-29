"use client";

import Logo from "@/components/ui/Logo";
import GoogleSignIn from "@/components/auth/GoogleSignIn";
import React, { Suspense, useState } from "react";
import {
  Mail,
  Lock,
  Heart,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

import { login, requestLoginOTP, loginWithOTP } from "@/app/actions/auth";

import { BeatLoader } from "react-spinners";

const LoginPage = () => {
  const router = useRouter();
  const loginRequired = useSearchParams().get("reason") === "auth";

  const [loginMethod, setLoginMethod] = useState("password");
  const [otpSent, setOtpSent] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [resendTimer, setResendTimer] = useState(0);

  const inputClasses =
    "w-full px-4 py-3 border border-emerald-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]";

  const labelClasses =
    "block font-medium mb-1 text-gray-700 flex items-center gap-2";

  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // PASSWORD LOGIN
  const handlePasswordLogin = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setMessage("");

    try {
      const { data, error } = await login({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (error) {
        // Unverified accounts are verified by signing up again
        showMessage(
          error === "Please verify your email before logging in"
            ? `${error}. Sign up again to get a new code.`
            : error,
        );
        return;
      }

      showMessage(data.message, "success");

      setFormData({
        email: "",
        password: "",
      });

      router.push("/create-prescription");
      router.refresh();
    } catch (error) {
      showMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // REQUEST LOGIN OTP
  const handleRequestOTP = async (e) => {
    e.preventDefault();

    if (!formData.email.trim()) {
      showMessage("Please enter your email address.");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const { data, error } = await requestLoginOTP({
        email: formData.email.trim(),
      });

      if (error) {
        showMessage(error);
        return;
      }

      setOtpSent(true);
      showMessage(
        data.message || "If your account is eligible, an OTP will be sent.",
        "success",
      );

      setResendTimer(60);

      const timer = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }

          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      showMessage("Unable to request OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // VERIFY LOGIN OTP
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      showMessage("Please enter the complete 6-digit OTP.");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const { data, error } = await loginWithOTP({
        email: formData.email.trim(),
        otp,
      });

      if (error) {
        showMessage(error);
        return;
      }

      showMessage(data.message, "success");

      setOtp("");
      setFormData({
        email: "",
        password: "",
      });

      router.push("/create-prescription");
      router.refresh();
    } catch (error) {
      showMessage("OTP verification failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // RESEND OTP
  const handleResendOTP = async () => {
    if (resendTimer > 0 || isLoading) return;

    setIsLoading(true);
    setMessage("");

    try {
      const { data, error } = await requestLoginOTP({
        email: formData.email.trim(),
      });

      if (error) {
        showMessage(error);
        return;
      }

      showMessage(data.message, "success");
      setOtp("");
      setResendTimer(60);

      const timer = setInterval(() => {
        setResendTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }

          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      showMessage("Unable to resend OTP.");
    } finally {
      setIsLoading(false);
    }
  };

  const changeLoginMethod = (method) => {
    setLoginMethod(method);
    setOtpSent(false);
    setOtp("");
    setMessage("");
    setResendTimer(0);
  };

  return (
    <div className="min-h-screen w-full bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-teal-100/60 blur-3xl pointer-events-none" />

      <div className="relative w-full min-h-screen overflow-hidden bg-white">
        <div className="grid min-h-screen lg:grid-cols-2">
          {/* LEFT PANEL */}
          <div className="hidden lg:flex relative min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#064e3b] via-[#047857] to-[#10b981] p-12 xl:p-16 text-white">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border-[40px] border-white" />
              <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border-[50px] border-white" />
            </div>

            <div className="relative z-10">
              <Logo light />
            </div>

            <div className="relative z-10">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide text-emerald-50 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                YOUR PRACTICE, SIMPLIFIED
              </div>

              <h1 className="text-4xl xl:text-5xl font-bold leading-[1.15] tracking-tight">
                Better care
                <br />
                starts with
                <br />
                <span className="text-emerald-200">better tools.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-7 text-emerald-50/85">
                Manage patients, organize prescriptions and streamline your
                everyday practice with MedPuls.
              </p>

              <div className="mt-10 overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
                <img
                  src="/doc.png"
                  alt="Doctor illustration"
                  className="w-full h-[260px] object-contain rounded-xl"
                />
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between text-xs text-emerald-100/70">
              <span>© {new Date().getFullYear()} MedPuls</span>
              <span>Healthcare, made simpler.</span>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12 lg:px-14 xl:px-20">
            <div className="w-full max-w-md">
              {/* Mobile logo */}
              <div className="lg:hidden mb-10">
                <Logo />
              </div>

              <div className="mb-9">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <Lock size={23} />
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  Welcome back<span className="text-emerald-600">.</span>
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Sign in to your MedPuls account and get back to caring for
                  your patients.
                </p>
              </div>

              {/* AUTH REQUIRED MESSAGE */}
              {loginRequired && !message && (
                <div
                  role="alert"
                  className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
                >
                  Please log in first to access that page.
                </div>
              )}

              {/* SUCCESS / ERROR MESSAGE */}
              {message && (
                <div
                  role="alert"
                  className={`mb-5 rounded-xl border px-4 py-3 text-sm font-medium ${
                    messageType === "success"
                      ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                      : "border-red-100 bg-red-50 text-red-600"
                  }`}
                >
                  {message}
                </div>
              )}

              {/* LOGIN METHOD SWITCH */}
              <div className="mb-8 grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1.5">
                <button
                  type="button"
                  onClick={() => changeLoginMethod("password")}
                  className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all duration-200 ${
                    loginMethod === "password"
                      ? "bg-white text-emerald-700 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <Lock size={16} />
                  Password
                </button>

                <button
                  type="button"
                  onClick={() => changeLoginMethod("otp")}
                  className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all duration-200 ${
                    loginMethod === "otp"
                      ? "bg-white text-emerald-700 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <ShieldCheck size={17} />
                  Login with OTP
                </button>
              </div>

              {/* PASSWORD LOGIN */}
              {loginMethod === "password" && (
                <form onSubmit={handlePasswordLogin} className="space-y-5">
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
                      className={`${inputClasses} rounded-xl border-slate-200 bg-slate-50/70 py-3.5 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                      placeholder="doctor@example.com"
                    />
                  </div>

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
                        className={`${inputClasses} rounded-xl border-slate-200 bg-slate-50/70 py-3.5 pr-12 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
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

                    {/* <div className="mt-3 flex justify-end">
                      <Link
                        href="/forgot-password"
                        className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
                      >
                        Forgot password?
                      </Link>
                    </div> */}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {isLoading ? (
                      <BeatLoader color="white" size={10} />
                    ) : (
                      "Sign In"
                    )}
                  </button>
                </form>
              )}

              {/* OTP LOGIN */}
              {loginMethod === "otp" && (
                <form
                  onSubmit={otpSent ? handleVerifyOTP : handleRequestOTP}
                  className="space-y-5"
                >
                  {!otpSent ? (
                    <>
                      <div>
                        <label htmlFor="otp-email" className={labelClasses}>
                          <Mail className="h-4 w-4 text-emerald-600" />
                          Registered Email Address
                        </label>

                        <input
                          type="email"
                          id="otp-email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className={`${inputClasses} rounded-xl border-slate-200 bg-slate-50/70 py-3.5 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                          placeholder="doctor@example.com"
                        />

                        <p className="mt-3 text-xs leading-5 text-slate-400">
                          We'll send a one-time verification code to your
                          registered email.
                        </p>
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                      >
                        {isLoading ? (
                          <BeatLoader color="white" size={10} />
                        ) : (
                          "Send OTP"
                        )}
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="mb-7 text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                          <ShieldCheck className="h-8 w-8" />
                        </div>

                        <h3 className="text-xl font-bold text-slate-900">
                          Verify your email
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                          Enter the 6-digit OTP sent to
                        </p>

                        <p className="mt-1 break-all font-semibold text-emerald-700">
                          {formData.email}
                        </p>
                      </div>

                      <div>
                        <label htmlFor="otp" className={labelClasses}>
                          <Lock className="h-4 w-4 text-emerald-600" />
                          Enter OTP
                        </label>

                        <input
                          type="text"
                          id="otp"
                          name="otp"
                          value={otp}
                          onChange={(e) =>
                            setOtp(
                              e.target.value.replace(/\D/g, "").slice(0, 6),
                            )
                          }
                          required
                          maxLength={6}
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          className={`${inputClasses} rounded-xl border-slate-200 bg-slate-50/70 py-4 text-center text-2xl font-bold tracking-[0.6em] focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10`}
                          placeholder="000000"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading || otp.length !== 6}
                        className="flex w-full items-center justify-center rounded-xl bg-emerald-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                      >
                        {isLoading ? (
                          <BeatLoader color="white" size={10} />
                        ) : (
                          "Verify OTP & Sign In"
                        )}
                      </button>

                      <div className="flex items-center justify-between gap-3 pt-2 text-sm">
                        <button
                          type="button"
                          onClick={() => {
                            setOtpSent(false);
                            setOtp("");
                            setMessage("");
                          }}
                          className="flex items-center gap-1.5 font-medium text-slate-500 transition hover:text-emerald-700"
                        >
                          <ArrowLeft size={15} />
                          Change Email
                        </button>

                        <button
                          type="button"
                          onClick={handleResendOTP}
                          disabled={resendTimer > 0 || isLoading}
                          className="flex items-center gap-1.5 font-semibold text-emerald-700 transition hover:text-emerald-800 disabled:cursor-not-allowed disabled:text-slate-400"
                        >
                          <RefreshCw size={14} />
                          {resendTimer > 0
                            ? `Resend in ${resendTimer}s`
                            : "Resend OTP"}
                        </button>
                      </div>
                    </>
                  )}
                </form>
              )}

              <GoogleSignIn />

              {/* SIGNUP LINK */}
              <div className="mt-9 border-t border-slate-100 pt-7 text-center">
                <p className="text-sm text-slate-500">
                  Don't have an account?{" "}
                  <Link
                    href="/signup"
                    className="font-bold text-emerald-700 transition hover:text-emerald-800"
                  >
                    Sign up
                  </Link>
                </p>
              </div>

              <p className="mt-7 text-center text-[11px] text-slate-400">
                Secure access to your MedPuls workspace.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Suspense boundary for useSearchParams
const Page = () => (
  <Suspense
    fallback={
      <div className="min-h-screen flex items-center justify-center">
        <BeatLoader color="#10b981" />
      </div>
    }
  >
    <LoginPage />
  </Suspense>
);

export default Page;
