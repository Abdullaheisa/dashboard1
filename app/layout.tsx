import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Autours - Admin Dashboard",
  description: "Professional admin dashboard for Autours car rental platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
