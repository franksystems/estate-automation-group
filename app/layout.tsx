import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Estate Automation Group",
  description:
    "Automation systems for estate and probate law firms. Streamline intake, document workflows, and client communication.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
