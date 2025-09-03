import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bagmane Group - Pioneering Innovation Meets Architectural Foresight",
  description:
    "Bagmane Group combines cutting-edge technology with building information modeling to create transformative architectural solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-serif">{children}</body>
    </html>
  );
}
