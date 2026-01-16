import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WriteWise English - Master English Through Interactive Translation",
  description: "AI-powered English writing practice with sentence-by-sentence translation, instant grammar feedback, vocabulary builder, and gamified progress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
