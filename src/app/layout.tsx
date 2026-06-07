import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ESU Automation | Automation Specialist Portfolio",
  description:
    "Premium automation specialist portfolio — Make.com, n8n, Zapier, AI Voice Agents, and custom API integrations that scale your business.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  keywords: [
    "automation specialist",
    "Make.com",
    "n8n",
    "Zapier",
    "AI voice agents",
    "workflow automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${sans.variable} font-sans min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
