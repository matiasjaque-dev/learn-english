import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { MuiProvider } from "@/app/components/providers/MuiProvider";
import { QueryProvider } from "@/hooks/providers/QueryProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LingoCoach AI",
  description: "Practice tech English with an AI coach",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <MuiProvider>
          <QueryProvider>{children}</QueryProvider>
        </MuiProvider>
      </body>
    </html>
  );
}
