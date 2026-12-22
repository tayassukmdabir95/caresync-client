import PagePreview from "@/components/starter/page-preview";

export const metadata = { title: "Profile settings" };

export default function Page() {
  return (
    <PagePreview
      section="Account"
      title="Profile settings"
      description="Manage contact details, biography and profile photo."
    />
  );
}
