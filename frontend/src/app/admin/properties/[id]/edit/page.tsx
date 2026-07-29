import { PropertyEditorForm } from "@/src/components/admin/PropertyEditorForm";

export default async function EditPropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PropertyEditorForm propertyId={id} />;
}
