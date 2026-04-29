import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GenAI for Software Engineers: From Copilot to Co-worker",
  description:
    "An immersive, interactive 2-hour masterclass transforming how software engineers work with AI — from code completion to autonomous AI co-workers.",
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
