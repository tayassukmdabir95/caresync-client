import PagePreview from "@/components/starter/page-preview";

export const metadata = { title: "Transaction audit" };

export default function Page() {
  return (
    <PagePreview
      section="Admin"
      title="Transaction audit"
      description="Inspect gateway records and payment status."
    />
  );
}
