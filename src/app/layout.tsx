import type { Metadata } from "next";
import { THEME_INITIALIZATION_SCRIPT } from "@/features/theme/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Disha Mehta — Software Engineer",
  description: "Software engineer building thoughtful web experiences, frontend platforms and exploring AI engineering.",
  metadataBase: new URL("https://mehtadisha.in"),
  openGraph: {
    title: "Disha Mehta — Software Engineer",
    description: "Building thoughtful experiences and engineering platforms for the web.",
    url: "https://mehtadisha.in",
    siteName: "Disha Mehta",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INITIALIZATION_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
