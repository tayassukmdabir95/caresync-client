import PagePreview from "@/components/starter/page-preview";

export const metadata = { title: "Patient overview" };

export default function Page() {
  return (
    <PagePreview
      section="Patient"
      title="Patient overview"
      description="Review the next visit and recent activity."
    />
  );
}
