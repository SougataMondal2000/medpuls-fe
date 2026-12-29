// Server-only: the only place that talks to the backend.
import { cookies } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { isExpired } from "@/lib/token";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";
const LOGIN = "/login?reason=auth";

class ApiError extends Error {
  constructor(message, data) {
    super(message);
    this.data = data;
  }
}

export async function serverApi(
  path,
  { method = "GET", body, auth = true, binary = false } = {},
) {
  const headers = {};
  if (auth) {
    const token = (await cookies()).get("token")?.value;
    if (!token || isExpired(token)) redirect(LOGIN);
    headers.Authorization = `Bearer ${token}`;
  }

  const isForm = body instanceof FormData;
  if (body && !isForm) headers["Content-Type"] = "application/json";

  let response;
  try {
    response = await fetch(BACKEND_URL.replace(/\/$/, "") + path, {
      method,
      headers,
      body: body && !isForm ? JSON.stringify(body) : body,
      cache: "no-store",
    });
  } catch (error) {
    console.error(error);
    throw new ApiError("Service unavailable. Please try again.");
  }

  if (auth && response.status === 401) redirect(LOGIN);
  if (response.ok && binary) {
    return new Uint8Array(await response.arrayBuffer());
  }

  const data = await response.json().catch(() => null);

  // 403 also means "not yours to change", so only a rejected token (expired,
  // or the account was deleted) sends the user back to sign in
  if (
    auth &&
    response.status === 403 &&
    data?.message === "Invalid or expired token"
  ) {
    redirect(LOGIN);
  }

  if (!response.ok) {
    console.error("API REQUEST FAILED:", {
      path,
      method,
      status: response.status,
      response: data,
    });

    throw new ApiError(
      data?.message || "Something went wrong. Please try again.",
      data,
    );
  }
  return data;
}

// For server actions: returns { data } or { error } so the UI can show the
// backend's message (Next.js hides thrown error messages in production).
export async function attempt(work) {
  try {
    return { data: await work() };
  } catch (error) {
    unstable_rethrow(error); // let redirect() through
    console.error(error);
    return {
      error:
        error instanceof ApiError
          ? error.message
          : "Something went wrong. Please try again.",
      details: error instanceof ApiError ? error.data : undefined,
    };
  }
}

// Ids come from the browser, so check them before putting them in a URL.
export function safeId(id) {
  if (!/^[A-Za-z0-9_-]+$/.test(id)) throw new Error("Invalid id");
  return id;
}

export async function getDoctorId() {
  try {
    const profile = JSON.parse((await cookies()).get("profile").value);
    return safeId(profile.id);
  } catch (error) {
    unstable_rethrow(error);
    redirect(LOGIN);
  }
}
