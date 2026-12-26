import PrescriptionForm from "@/components/prescription/PrescriptionForm";
import { serverApi } from "@/lib/serverApi";

export default async function Page() {
  const [patients, misc] = await Promise.all([
    serverApi("/patients"),
    serverApi("/misc-combined-data"),
  ]);

  return (
    <div>
      <PrescriptionForm patients={patients} miscData={misc.miscData} />
    </div>
  );
}
