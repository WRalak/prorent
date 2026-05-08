import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PropRent — Find Your Perfect Home",
  description: "Kenya's most trusted rental marketplace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}