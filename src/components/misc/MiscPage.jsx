import { Layers3 } from "lucide-react";
import PageContainer from "@/components/layout/PageContainer";
import PageHeader from "@/components/layout/PageHeader";
import MiscComponent from "@/components/misc/MiscComponent";
import MiscTable from "@/components/misc/MiscTable";
import { serverApi } from "@/lib/serverApi";

export default async function MiscPage({ type, name, sampleFile }) {
  const items = await serverApi(`/misc?type=${type}`);

  return (
    <PageContainer>
      <PageHeader
        breadcrumbs={[{ label: "Misc Management" }, { label: name }]}
        icon={Layers3}
        title={`Manage ${name}`}
        description="Add records manually or from Excel, then search, edit and manage them."
        badge="Misc Management"
      />

      <div className="space-y-6">
        <MiscComponent miscType={type} miscName={name} sampleFile={sampleFile} />
        <MiscTable type={type} miscName={name} initialData={items} />
      </div>
    </PageContainer>
  );
}
