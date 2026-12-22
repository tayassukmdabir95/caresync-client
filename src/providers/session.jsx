"use client";
import { createContext, useContext, useEffect, useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { postAccount, messageFor } from "@/lib/account";

const Session = createContext(null);
export function useSession() { return useContext(Session); }

export default function SessionProvider({ children }) {
  const [user, setUser] = useState(undefined);
  const version = useRef(0);
  const router = useRouter();
  const refresh = useCallback(async () => {
    const ticket = ++version.current;
    try {
      const data = await api("/auth/me");
      if (ticket === version.current) setUser(data.user);
    } catch {
      if (ticket === version.current) setUser(null);
    }
  }, []);
  useEffect(() => {
    const update = () => { void refresh(); };
    const timer = setTimeout(update, 0);
    window.addEventListener("focus", update);
    window.addEventListener("pageshow", update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", update);
      window.removeEventListener("pageshow", update);
    };
  }, [refresh]);
  async function login(credentials) {
    await postAccount("login", credentials);
    const { user: current } = await api("/auth/me");
    version.current++;
    setUser(current);
    toast.success("Welcome back, " + current.name);
    router.replace("/dashboard/" + current.role);
    router.refresh();
  }
  async function logout() {
    try {
      await postAccount("logout");
    } catch (error) {
      if (![401, 403].includes(error.status)) return toast.error(messageFor(error));
    }
    version.current++;
    setUser(null);
    toast.success("Signed out");
    router.replace("/login");
    router.refresh();
  }
  return <Session.Provider value={{ user, login, logout, refresh }}>{children}</Session.Provider>;
}
