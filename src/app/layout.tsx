import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Avatar Interaction Demo",
  description: "A lightweight, cursor-reactive avatar experience.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      {/* Codespaces/browser tooling can inject body styles before hydration. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}