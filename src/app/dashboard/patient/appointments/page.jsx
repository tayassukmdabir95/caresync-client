import PagePreview from "@/components/starter/page-preview";

export const metadata = { title: "My appointments" };

export default function Page() {
  return (
    <PagePreview
      section="Patient"
      title="My appointments"
      description="View bookings, check status and cancel pending visits."
    />
  );
}
