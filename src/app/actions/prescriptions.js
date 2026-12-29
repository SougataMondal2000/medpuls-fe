"use server";
import { serverApi, attempt, safeId, getDoctorId } from "@/lib/serverApi";

export async function createPrescription(prescription) {
  return attempt(async () => {
    const doctorId = await getDoctorId();
    const patientId = safeId(prescription.patientDetails);
    const created = await serverApi("/prescriptions", {
      method: "POST",
      body: prescription, // the backend sets the prescribing doctor
    });
    await serverApi(`/add-prescription/${patientId}/${doctorId}`, {
      method: "PUT",
      body: { prescriptionId: created._id },
    });
    return { id: created._id };
  });
}

export async function downloadPrescription(id) {
  return attempt(() =>
    serverApi(`/prescriptions/download/${safeId(id)}`, { binary: true }),
  );
}

export async function summarizePrescription(id) {
  return attempt(() =>
    serverApi(`/prescriptions/${safeId(id)}/summarize`, {
      method: "POST",
    }),
  );
}
