"use client";

import { useRef, useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { BeatLoader } from "react-spinners";
import { googleLogin } from "@/app/actions/auth";

// Must be one of the client IDs in the backend's GOOGLE_CLIENT_ID
const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

const inputClasses =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/10";

export default function GoogleSignIn() {
  const router = useRouter();
  const buttonRef = useRef(null);
  const idTokenRef = useRef("");

  const [newAccount, setNewAccount] = useState(null);
  const [phoneNo, setPhoneNo] = useState("");
  const [clinicName, setClinicName] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!CLIENT_ID) return null;

  const signIn = async (profile) => {
    setIsLoading(true);
    setError("");

    try {
      const result = await googleLogin({
        idToken: idTokenRef.current,
        profile,
      });

      if (result.needsProfile) {
        setNewAccount(result.needsProfile);
      } else if (result.error) {
        setError(result.error);
      } else {
        router.push("/create-prescription");
        router.refresh();
      }
    } catch {
      setError("Google sign-in failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderButton = () => {
    if (!window.google || !buttonRef.current) return;

    window.google.accounts.id.initialize({
      client_id: CLIENT_ID,
      callback: ({ credential }) => {
        idTokenRef.current = credential;
        setNewAccount(null);
        signIn();
      },
    });
    window.google.accounts.id.renderButton(buttonRef.current, {
      theme: "outline",
      size: "large",
      text: "continue_with",
      width: Math.min(buttonRef.current.offsetWidth, 400),
    });
  };

  const handleCreate = (e) => {
    e.preventDefault();
    signIn({ phoneNo: phoneNo.trim(), clinicName: clinicName.trim() });
  };

  return (
    <div className="mt-6 space-y-4">
      <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onReady={renderButton}
        onError={() => setError("Google sign-in needs an internet connection.")}
      />

      <div className="flex items-center gap-3 text-xs text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        or
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <div ref={buttonRef} className="flex w-full justify-center" />

      {error && (
        <p
          role="alert"
          className="text-center text-sm font-medium text-red-600"
        >
          {error}
        </p>
      )}

      {isLoading && !newAccount && (
        <div className="text-center">
          <BeatLoader color="#10b981" size={8} />
        </div>
      )}

      {newAccount && (
        <form
          onSubmit={handleCreate}
          className="space-y-3 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5"
        >
          <p className="text-sm text-slate-600">
            No account yet for <b className="break-all">{newAccount.email}</b>.
            Add your details to create one.
          </p>
          <input
            type="tel"
            required
            value={phoneNo}
            onChange={(e) => setPhoneNo(e.target.value)}
            placeholder="Phone number"
            aria-label="Phone number"
            className={inputClasses}
          />
          <input
            type="text"
            required
            value={clinicName}
            onChange={(e) => setClinicName(e.target.value)}
            placeholder="Clinic name"
            aria-label="Clinic name"
            className={inputClasses}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
          >
            {isLoading ? "Creating account..." : "Create account"}
          </button>
        </form>
      )}
    </div>
  );
}
