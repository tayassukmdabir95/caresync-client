"use client";
import { LinkGoogle } from "@/components/auth/google";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSession } from "@/providers/session";

const shortcuts = {
  patient: ["appointments", "My appointments"],
  operator: ["queue", "Schedule queue"],
  admin: ["appointments", "All appointments"],
};

export default function AccountMenu() {
  const { user, logout } = useSession();
  const [failed, setFailed] = useState(false);
  const menu = useRef(null);
  useEffect(() => {
    function close(e) {
      if (!menu.current) return;
      if (e.key === "Escape" || !menu.current.contains(e.target)) menu.current.open = false;
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  const base = "/dashboard/" + user.role;
  const [slug, title] = shortcuts[user.role];
  return (
    <details ref={menu} className="relative">
      <summary aria-label="Account menu" className="flex cursor-pointer list-none items-center gap-1 sm:gap-2">
        {user.photoURL && !failed ?
          <Image unoptimized src={user.photoURL} alt="" width={38} height={38} referrerPolicy="no-referrer"
            className="size-8 rounded-full sm:size-10 object-cover" onError={() => setFailed(true)} /> :
          <span className="grid size-8 place-items-center sm:size-10 rounded-full bg-teal-100 font-bold text-primary">{user.name[0]}</span>}
        <span className="hidden max-w-28 sm:block"><span className="block truncate text-sm font-bold">{user.name}</span>
          <span className="rounded bg-teal-50 px-1 text-xs font-semibold capitalize text-primary">{user.role}</span>
        </span>
        <ChevronDown size={16} />
      </summary>
      <div className="absolute -right-10 top-12 z-30 grid w-56 max-w-[calc(100vw-2rem)] gap-1 rounded-2xl border border-border bg-white p-3 text-sm shadow-xl sm:right-0">
        <p className="truncate p-2 font-bold sm:hidden">{user.name} · {user.role}</p>
        {[[base,"Dashboard"], [base + "/" + slug,title], ["/profile","Profile settings"]].map(([href,label]) =>
          <Link key={href} href={href} className="rounded-lg p-3 hover:bg-teal-50" onClick={() => { menu.current.open = false; }}>{label}</Link>)}
        <LinkGoogle />
        <button className="flex items-center gap-2 border-t border-border p-3 text-rose-700" onClick={logout}><LogOut size={15} /> Logout</button>
      </div>
    </details>
  );
}
