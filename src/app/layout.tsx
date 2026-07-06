import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MaxFit — Personal Training",
  description: "Demo landing page — MaxFit — Personal Training",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
