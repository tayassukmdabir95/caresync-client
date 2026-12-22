import PagePreview from "@/components/starter/page-preview";

export const metadata = { title: "Payment history" };

export default function Page() {
  return (
    <PagePreview
      section="Patient"
      title="Payment history"
      description="Review transactions and download PDF receipts."
    />
  );
}
