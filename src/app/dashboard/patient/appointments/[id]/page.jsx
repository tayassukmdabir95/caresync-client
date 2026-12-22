import PagePreview from "@/components/starter/page-preview";

export const metadata = { title: "Visit details" };

export default function Page() {
  return (
    <PagePreview
      section="Patient"
      title="Visit details"
      description="Access consultation details, prescriptions and notes."
    />
  );
}
