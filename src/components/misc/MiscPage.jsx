import MiscComponent from "@/components/misc/MiscComponent";
import MiscTable from "@/components/misc/MiscTable";
import { serverApi } from "@/lib/serverApi";

export default async function MiscPage({ type, name, sampleFile }) {
  const items = await serverApi(`/misc?type=${type}`);

  return (
    <div>
      <MiscComponent miscType={type} miscName={name} sampleFile={sampleFile} />
      <MiscTable type={type} miscName={name} initialData={items} />
    </div>
  );
}
