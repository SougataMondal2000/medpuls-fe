"use server";

import { cookies } from "next/headers";
import { serverApi, attempt, safeId } from "@/lib/serverApi";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 60 * 60 * 24 * 7,
  path: "/",
};

async function saveAuthCookies(data) {
  const store = await cookies();

  store.set("token", data.token, cookieOptions);
  store.set("profile", JSON.stringify(data.profile), cookieOptions);
}

// PASSWORD LOGIN
export async function login({ email, password }) {
  return attempt(async () => {
    const data = await serverApi("/login", {
      method: "POST",
      body: { email, password },
      auth: false,
    });

    await saveAuthCookies(data);

    return { message: data.message };
  });
}

// REQUEST LOGIN OTP
export async function requestLoginOTP({ email }) {
  return attempt(async () => {
    const data = await serverApi("/request-login-otp", {
      method: "POST",
      body: { email },
      auth: false,
    });

    return { message: data.message };
  });
}

// LOGIN USING OTP
export async function loginWithOTP({ email, otp }) {
  return attempt(async () => {
    const data = await serverApi("/login-with-otp", {
      method: "POST",
      body: { email, otp },
      auth: false,
    });

    await saveAuthCookies(data);

    return { message: data.message };
  });
}

// GOOGLE LOGIN
// profile ({ phoneNo, clinicName }) is only needed to create a new account
export async function googleLogin({ idToken, profile }) {
  const result = await attempt(async () => {
    const data = await serverApi("/auth/google", {
      method: "POST",
      body: { ...profile, idToken },
      auth: false,
    });

    await saveAuthCookies(data);

    return { message: data.message };
  });

  if (result.details?.requiresProfile) {
    const { email, doctorName } = result.details;
    return { needsProfile: { email, doctorName } };
  }
  return { data: result.data, error: result.error };
}

// DOCTOR SIGNUP
export async function signup(formData) {
  return attempt(async () => {
    const data = await serverApi("/signup", {
      method: "POST",
      body: formData,
      auth: false,
    });

    return {
      message: data.message,
      email: data.email,
      requiresVerification: data.requiresVerification,
    };
  });
}

// VERIFY SIGNUP OTP
export async function verifySignupOTP({ email, otp, password }) {
  return attempt(async () => {
    const data = await serverApi("/verify-signup-otp", {
      method: "POST",
      body: { email, otp, password },
      auth: false,
    });

    await saveAuthCookies(data);

    return { message: data.message };
  });
}

// RESEND SIGNUP OTP
export async function resendSignupOTP({ email }) {
  return attempt(async () => {
    const data = await serverApi("/resend-signup-otp", {
      method: "POST",
      body: { email },
      auth: false,
    });

    return { message: data.message };
  });
}

// LOGOUT
export async function logout() {
  const store = await cookies();

  store.delete("token");
  store.delete("profile");
}

export async function updateDoctorProfile(id, profileData) {
  return attempt(async () => {
    const data = await serverApi(`/update-doctor/${safeId(id)}`, {
      method: "PATCH",
      body: profileData,
    });

    if (data.updatedDoctor) {
      const store = await cookies();

      // Preserve the original profile ID used by getDoctorId()
      const existingProfile = JSON.parse(store.get("profile")?.value || "{}");

      const updatedProfile = {
        ...existingProfile,
        ...data.updatedDoctor,
        id:
          existingProfile.id || data.updatedDoctor.id || data.updatedDoctor._id,
      };

      store.set("profile", JSON.stringify(updatedProfile), cookieOptions);
    }

    return {
      message: data.message,
      profile: data.updatedDoctor,
    };
  });
}
