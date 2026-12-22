import Link from "next/link";
import { navigation } from "@/config/navigation";
import Brand from "./brand";

const sections = [
  ["Find care", navigation.slice(1, 3).concat([navigation[4]])],
  ["CareSync", [["/about", "About us"], navigation[3], ["/contact", "Contact support"]]],
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#0b302f] text-white">
      <div className="shell py-10">
        <div className="grid grid-cols-2 gap-7 md:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Brand inverse />
            <p className="mt-4 max-w-sm text-sm leading-6 text-teal-50/80">
              CareSync helps you find care. Information on this site cannot replace professional medical advice.
            </p>
          </div>
          {sections.map(([title, links]) => (
            <nav key={title} aria-label={title} className="flex flex-col items-start gap-3 text-sm">
              <h2 className="font-bold text-lime-200">{title}</h2>
              {links.map(([url, label]) => <Link className="hover:underline" href={url} key={url}>{label}</Link>)}
            </nav>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-teal-50/90">
          <span>© {new Date().getFullYear()} CareSync. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="https://x.com/" aria-label="X" target="_blank" rel="noopener noreferrer">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
