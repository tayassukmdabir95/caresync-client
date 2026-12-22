import PagePreview from "@/components/starter/page-preview";

export const metadata = { title: "Payment failed" };

export default function Page() {
  return (
    <PagePreview
      section="Account"
      title="Payment failed"
      description="Review a failed payment and retry checkout."
    />
  );
}
