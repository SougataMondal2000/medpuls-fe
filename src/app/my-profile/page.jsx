import Profile from "@/components/profile/Profile";
import { serverApi, getDoctorId } from "@/lib/serverApi";
import { log } from "console";

export default async function Page() {
  const [doctor, patients] = await Promise.all([
    serverApi(`/doctor/${await getDoctorId()}`),
    serverApi("/patients"),
  ]);

  // Send the browser only the doctor fields the screen shows.
  const summary = {
    doctorName: doctor?.doctorName,
    doctorId: doctor?.doctorId,
    email: doctor?.email,
    phoneNo: doctor?.phoneNo,
    doctorType: doctor?.doctorType,
    totalPatients: doctor?.patients?.length || 0,
    totalPrescriptions: doctor?.previousPrescriptions?.length || 0,
    clinicName: doctor?.clinicName,
    clinicAddress: doctor?.clinicAddress,
    education: doctor?.education || [],
    awards: doctor?.awards || [],
    certificates: doctor?.certificates || [],
    _id: doctor?._id,
  };
  log("Doctor Summary:", summary?.doctorType);
  return (
    <div>
      <Profile doctor={summary} patients={patients} />
    </div>
  );
}
