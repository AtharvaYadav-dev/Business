import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ShipChat — Ideas Shipped in 48 Hours. Zero Calls.",
  description:
    "100% asynchronous, zero-meeting productized engineering & web/automation studio for founders in India (₹) and globally ($). Drop a brief in chat, get shipped work in 48 hours.",
  openGraph: {
    title: "ShipChat — Ideas Shipped in 48 Hours. Zero Calls.",
    description:
      "Skip the Zoom calls. Drop a chat, get production-ready landing pages, UI sprints, and AI automations in 48 hours.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans bg-[#0D0A1E] text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
