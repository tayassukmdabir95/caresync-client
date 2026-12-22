import PagePreview from "@/components/starter/page-preview";

export const metadata = { title: "Patient queue" };

export default function Page() {
  return (
    <PagePreview
      section="Operator"
      title="Patient queue"
      description="Check attendance and update appointment progress."
    />
  );
}
