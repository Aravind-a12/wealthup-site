import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WealthUp",
  description: "Plan your life goals with personalized goal-based investing."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
