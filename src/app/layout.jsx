import { GoogleNotice } from "@/components/auth/google";
import SessionProvider from "@/providers/session";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

export const metadata = {
  title: { default: "CareSync | Find specialist care", template: "%s | CareSync" },
  description: "Explore specialists, clinics and consultation options with CareSync.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col">
        <script dangerouslySetInnerHTML={{__html:"try{var applyTheme=function(){document.documentElement.dataset.theme=localStorage.getItem('caresync-theme')==='dark'?'dark':'light'};applyTheme();window.addEventListener('storage',applyTheme)}catch(e){}"}} />
        <a href="#main" className="sr-only focus:not-sr-only focus:bg-white focus:p-4">Skip to content</a>
        <SessionProvider>
        <Navbar />
        <main id="main" className="shell py-10 md:py-14">{children}</main>
        <Footer />
        </SessionProvider>
        <Toaster richColors />
        <GoogleNotice />
      </body>
    </html>
  );
}
