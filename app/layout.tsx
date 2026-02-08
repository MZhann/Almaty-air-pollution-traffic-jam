import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Almaty Air & Traffic Map",
  description: "Air pollution and traffic congestion map for Almaty, Kazakhstan",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
