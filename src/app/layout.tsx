import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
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
  title: "ShipChat — Zero-Meeting Async Tech & Web Studio | 48-Hour Delivery",
  description:
    "Skip the Zoom calls. Drop a chat, get shipped work in 48 hours. Production-ready landing pages, product UI sprints, and AI automations at transparent INR & USD pricing.",
  openGraph: {
    title:
      "ShipChat — Skip the Zoom calls. Drop a chat, get shipped work in 48 hours.",
    description:
      "100% asynchronous productized engineering & web/automation studio built for busy founders in India and globally.",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans bg-bg-primary text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
