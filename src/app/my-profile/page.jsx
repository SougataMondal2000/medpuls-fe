import Profile from "@/components/profile/Profile";
import { serverApi, getDoctorId } from "@/lib/serverApi";

export default async function Page() {
  const [doctor, patients] = await Promise.all([
    serverApi(`/doctor/${await getDoctorId()}`),
    serverApi("/patients"),
  ]);

  // Send the browser only the doctor fields the screen shows.
  const summary = {
    doctorName: doctor?.doctorName,
    email: doctor?.email,
    phoneNo: doctor?.phoneNo,
    specialty: doctor?.specialty,
    totalPatients: doctor?.patients?.length || 0,
    totalPrescriptions: doctor?.previousPrescriptions?.length || 0,
  };

  return (
    <div>
      <Profile doctor={summary} patients={patients} />
    </div>
  );
}
