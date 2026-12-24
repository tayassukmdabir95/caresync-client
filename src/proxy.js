import { NextResponse } from "next/server";
import { apiUrl } from "./lib/api";

export async function proxy(request) {
  const redirect = (path) => NextResponse.redirect(new URL(path, request.url));
  const serverApi = process.env.API_SERVER_URL ? process.env.API_SERVER_URL.replace(/\/$/,"") + "/api" : apiUrl;
  const token = request.cookies.get("accessToken")?.value;
  if (!token) return redirect("/login");
  try {
    const response = await fetch(serverApi + "/auth/me", {
      headers: { Cookie: "accessToken=" + encodeURIComponent(token) },
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(12000),
    });
    if (response.status === 401 || response.status === 403) return redirect("/login");
    if (!response.ok) throw new Error("Session check unavailable");
    const { user } = await response.json();
    if (!["patient", "operator", "admin"].includes(user?.role)) return redirect("/login");
    const [, section, role] = request.nextUrl.pathname.split("/");
    if ((section === "dashboard" && role !== user.role) ||
        (section === "book" && user.role !== "patient")) {
      return redirect("/dashboard/" + user.role);
    }
    const result = NextResponse.next();
    result.headers.set("Cache-Control", "private, no-store");
    return result;
  } catch {
    return new NextResponse("Cannot check your session. Check the API and reload.", { status: 503 });
  }
}

export const config = { matcher: ["/dashboard/:path*", "/profile", "/book/:path*"] };
