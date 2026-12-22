import "@fontsource-variable/manrope";
import "./globals.css";
import { Toaster } from "sonner";
import Brand from "@/components/layout/brand";

export const metadata = {
  title: { default: "CareSync | Workspace", template: "%s | CareSync" },
  description: "Specialist care and consultation booking workspace.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="mx-auto max-w-6xl px-5 sm:px-10">
        <header className="flex items-center justify-between border-b border-border py-6">
          <Brand />
          <span className="rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold text-teal-800">Development</span>
        </header>
        <main className="py-10 md:py-14">{children}</main>
        <footer className="border-t border-border py-6 text-sm text-slate-600">
          CareSync preview · Use sample data only. This workspace does not provide medical advice.
        </footer>
        <Toaster richColors />
      </body>
    </html>
  );
}
