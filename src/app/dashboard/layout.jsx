"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useSession } from "@/providers/session";
import pages from "@/config/pages.json";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }) {
  const { user } = useSession();
  const path = usePathname();
  const router = useRouter();
  const role = path.split("/")[2];
  useEffect(() => {
    if (user === null) router.replace("/login");
    else if (user && role !== user.role) router.replace("/dashboard/" + user.role);
  }, [user, role, router]);
  if (!user || user.role !== role) return <p role="status">Checking your session…</p>;
  const links = pages[role[0].toUpperCase() + role.slice(1)];
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[16rem_1fr]">
      <aside className="rounded-3xl bg-[#0b3836] p-5 text-white">
        <p className="text-xs font-bold uppercase tracking-widest text-lime-200">{role} dashboard</p>
        <h1 className="my-3 truncate text-xl font-bold">{user.name}</h1>
        {role === "operator" && user.verificationStatus === "pending" &&
          <p className="mb-4 text-sm text-teal-100">Verification pending</p>}
        <nav aria-label="Dashboard" className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
          {links.filter(link => !link.href.endsWith("/sample")).map(({ href, title }) =>
            <Link key={href} href={href} prefetch={false} aria-current={path === href ? "page" : undefined}
              className={cn("rounded-xl p-3 text-sm font-semibold", path === href ? "bg-lime-200 text-teal-950" : "hover:bg-white/10")}>
              {title}
            </Link>)}
        </nav>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
