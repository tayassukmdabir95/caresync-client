import PagePreview from "@/components/starter/page-preview";

export const metadata = { title: "Payment received" };

export default function Page() {
  return (
    <PagePreview
      section="Account"
      title="Payment received"
      description="Check the verified transaction before confirming the booking."
    />
  );
}
