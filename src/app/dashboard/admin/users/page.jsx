import PagePreview from "@/components/starter/page-preview";

export const metadata = { title: "User management" };

export default function Page() {
  return (
    <PagePreview
      section="Admin"
      title="User management"
      description="Review accounts and assign roles."
    />
  );
}
