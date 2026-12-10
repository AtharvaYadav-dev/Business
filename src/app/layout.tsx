import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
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
  title: "ShipChat — Zero-Meeting Async Tech & Web Studio | 48-Hour Delivery",
  description:
    "Skip the Zoom calls. Drop a chat, get shipped work in 48 hours. Production-ready landing pages, UI sprints, and AI automations at transparent INR & USD pricing.",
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
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-[#FAF8FF] text-[#0F1021] antialiased">
        {children}
      </body>
    </html>
  );
}
