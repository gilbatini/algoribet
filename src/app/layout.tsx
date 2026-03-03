import type { Metadata } from "next";
import { Bebas_Neue, DM_Mono } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AlgoriBet — Predict. Compete. Dominate.",
  description: "The social prediction market for your group chats.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmMono.variable}`}>
      <body
        style={{
          fontFamily: "var(--font-dm-mono), 'Fira Mono', monospace",
          background: "#0A0A0A",
          color: "#E8E8E8",
          minHeight: "100vh",
        }}
      >
        {children}
      </body>
    </html>
  );
}
