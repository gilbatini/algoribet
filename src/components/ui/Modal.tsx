"use client";

import { useEffect } from "react";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({ title, onClose, children }: ModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.8)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md rounded-xl p-6"
        style={{ background: "#141414", border: "1px solid #2A2A2A" }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2
            className="text-xl tracking-widest"
            style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", color: "#E8E8E8" }}
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            className="font-mono text-sm transition-colors hover:text-white"
            style={{ color: "#555" }}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
