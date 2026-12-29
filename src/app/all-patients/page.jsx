import PatientManagementTable from "@/components/patients/PatientManagementTable";
import { serverApi, getDoctorId } from "@/lib/serverApi";

export default async function Page() {
  const patients = await serverApi("/patients");
  return (
    <PatientManagementTable
      initialPatients={patients}
      doctorId={await getDoctorId()}
    />
  );
}
