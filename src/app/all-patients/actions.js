"use server";
import { serverApi } from "@/lib/serverApi";

// Server actions can be called by anyone, so check the id before using it in a URL.
function patientPath(id) {
  if (!/^[A-Za-z0-9_-]+$/.test(id)) throw new Error("Invalid patient id");
  return `/patients/${id}`;
}

export async function getPatient(id) {
  return serverApi(patientPath(id));
}

export async function updatePatient(id, patient) {
  return serverApi(patientPath(id), { method: "PUT", body: patient });
}

export async function deletePatient(id) {
  await serverApi(patientPath(id), { method: "DELETE" });
}
