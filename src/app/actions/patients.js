"use server";
import { serverApi, attempt, safeId, getDoctorId } from "@/lib/serverApi";

export async function createPatient(patient) {
  return attempt(async () => {
    const doctorId = await getDoctorId();
    // The backend makes the signed-in doctor the parent
    const created = await serverApi("/patients", {
      method: "POST",
      body: patient,
    });
    await serverApi(`/add-patient/${doctorId}`, {
      method: "PUT",
      body: { patientId: created._id },
    });
  });
}

export async function getPatient(id) {
  return attempt(() => serverApi(`/patients/${safeId(id)}`));
}

export async function updatePatient(id, patient) {
  return attempt(() =>
    serverApi(`/patients/${safeId(id)}`, { method: "PUT", body: patient }),
  );
}

export async function deletePatient(id) {
  return attempt(async () => {
    await serverApi(`/patients/${safeId(id)}`, { method: "DELETE" });
  });
}
