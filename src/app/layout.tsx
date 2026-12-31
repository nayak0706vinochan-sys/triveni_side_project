import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PJ1 — Order, Vendor & Payment Tracker",
  description: "Company management system for receptionist orders, approvals, and finance payment tracking.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#FFFFFF] font-sans text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
