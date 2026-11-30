import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Karya AI | Employee Management Platform",
    template: "%s | Karya AI",
  },
  description:
    "Karya AI is a single-page employee management platform. Assign tasks, track projects, review daily reports and keep your whole team in sync from one dashboard.",
  applicationName: "Karya AI",
  keywords: [
    "employee management",
    "task tracking",
    "project management",
    "daily reports",
    "team dashboard",
    "Karya AI",
  ],
  openGraph: {
    title: "Karya AI | Employee Management Platform",
    description:
      "Assign tasks, track projects and review daily reports from one calm dashboard.",
    siteName: "Karya AI",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
