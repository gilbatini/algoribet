"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";

export default function LoginPage() {
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [username, setUsername] = useState("");
  const login = useStore((s) => s.login);
  const loggedIn = useStore((s) => s.loggedIn);
  const router = useRouter();

  useEffect(() => {
    if (loggedIn) router.replace("/feed");
  }, [loggedIn, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    router.push("/feed");
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{ background: "#0A0A0A" }}
    >
      {/* Logo */}
      <div className="mb-2 text-center">
        <div
          className="text-6xl tracking-widest mb-1"
          style={{ fontFamily: "var(--font-bebas), Impact, sans-serif", color: "#C8FF00" }}
        >
          ALGORIBET
        </div>
        <p className="font-mono text-xs tracking-widest" style={{ color: "#555" }}>
          PREDICT · COMPETE · DOMINATE
        </p>
      </div>

      {/* Card */}
      <div
        className="w-full max-w-sm mt-8 rounded-2xl p-7"
        style={{ background: "#141414", border: "1px solid #2A2A2A" }}
      >
        {/* Tabs */}
        <div className="flex gap-1 mb-6 p-1 rounded-lg" style={{ background: "#0F0F0F" }}>
          {(["login", "signup"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-2 rounded-md font-mono text-xs tracking-widest uppercase transition-all"
              style={{
                background: tab === t ? "#C8FF00" : "transparent",
                color: tab === t ? "#0A0A0A" : "#555",
              }}
            >
              {t === "login" ? "LOG IN" : "SIGN UP"}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {tab === "signup" && (
            <div>
              <label className="font-mono text-[10px] tracking-widest mb-1 block" style={{ color: "#555" }}>
                USERNAME
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. gilbert"
                className="w-full px-3 py-2.5 rounded-lg font-mono text-sm transition-all"
                style={{ background: "#0F0F0F", border: "1px solid #2A2A2A", color: "#E8E8E8" }}
              />
            </div>
          )}

          <div>
            <label className="font-mono text-[10px] tracking-widest mb-1 block" style={{ color: "#555" }}>
              EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3 py-2.5 rounded-lg font-mono text-sm transition-all"
              style={{ background: "#0F0F0F", border: "1px solid #2A2A2A", color: "#E8E8E8" }}
            />
          </div>

          <div>
            <label className="font-mono text-[10px] tracking-widest mb-1 block" style={{ color: "#555" }}>
              PASSWORD
            </label>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2.5 rounded-lg font-mono text-sm transition-all"
              style={{ background: "#0F0F0F", border: "1px solid #2A2A2A", color: "#E8E8E8" }}
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full py-3 rounded-lg transition-all"
            style={{
              background: "#C8FF00",
              color: "#0A0A0A",
              fontFamily: "var(--font-bebas), Impact, sans-serif",
              fontSize: 20,
              letterSpacing: 3,
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#a8d800")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "#C8FF00")}
          >
            {tab === "login" ? "LOG IN" : "CREATE ACCOUNT"}
          </button>
        </form>

        <p className="font-mono text-[10px] text-center mt-5" style={{ color: "#333" }}>
          No real money · Virtual predictions only
        </p>
      </div>

      <div className="mt-6 font-mono text-[10px] text-center" style={{ color: "#2A2A2A" }}>
        Playing with Ivan · Shimex · Saz · Kenneth · Henry · Biggie · Musa · Robert · Collin · Dan · Roni
      </div>
    </div>
  );
}
