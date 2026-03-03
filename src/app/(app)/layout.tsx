"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";
import Sidebar from "@/components/layout/Sidebar";
import BottomNav from "@/components/layout/BottomNav";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const loggedIn = useStore((s) => s.loggedIn);
  const router = useRouter();

  useEffect(() => {
    if (!loggedIn) router.replace("/");
  }, [loggedIn, router]);

  if (!loggedIn) return null;

  return (
    <div className="flex min-h-screen" style={{ background: "#0A0A0A" }}>
      <Sidebar />
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "32px 20px" }}>
          {children}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
