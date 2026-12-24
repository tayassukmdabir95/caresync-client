"use client";

import ThemeToggle from "./theme-toggle";
import AccountMenu from "./account-menu";
import { useSession } from "@/providers/session";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { navigation } from "@/config/navigation";
import { cn } from "@/lib/utils";
import Brand from "./brand";
import { Button } from "@/components/ui/button";

function NavLinks({ close }) {
  const path = usePathname();
  return navigation.map(([url, label]) => {
    const active = path === url || (url !== "/" && path.startsWith(url + "/"));
    return (
      <Link key={url} href={url} onClick={close} aria-current={active ? "page" : undefined}
        className={cn("flex items-center gap-1.5 rounded-lg px-3 py-3 text-sm font-semibold hover:text-primary xl:px-0",
          active ? "bg-teal-50 text-primary xl:bg-transparent xl:underline xl:decoration-2 xl:underline-offset-8" : "text-slate-700")}>
        {url === "/ai-assistant" && <Sparkles aria-hidden="true" size={16} className="text-primary" />}
        {label}
      </Link>
    );
  });
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useSession();
  const toggle = useRef(null);
  function dismiss(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      toggle.current.focus();
    }
  }
  return (
    <header onKeyDown={dismiss} className="border-b border-border bg-white">
      <div className="shell flex min-h-20 items-center justify-between gap-2">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex"><NavLinks /></nav>
        <div className="flex items-center gap-2 sm:gap-4"><ThemeToggle/>
          {user ? <AccountMenu key={user.id} /> : user === undefined ? <span className="w-12" /> : <>
          <Link href="/login" className="hidden text-sm font-bold hover:text-primary sm:block">Login</Link>
          <Button asChild className="min-h-10 max-[480px]:hidden"><Link href="/register">Register</Link></Button>
          </>}
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
            className="rounded-full border border-border p-2 xl:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="shell pb-4 xl:hidden">
        <NavLinks close={() => setOpen(false)} />
        {user === null && <>
        <Link href="/register" onClick={() => setOpen(false)} className="block px-3 py-3 text-sm font-bold min-[481px]:hidden">Register</Link>
        <Link href="/login" onClick={() => setOpen(false)}
          className="block rounded-full bg-primary py-3 text-center text-sm font-bold text-white sm:hidden">Login</Link>
        </>}
      </nav>
    </header>
  );
}
