import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { MuiProvider } from "@/app/components/providers/MuiProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "LingoCoach AI",
  description: "Practice tech English with an AI coach",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <MuiProvider>{children}</MuiProvider>
      </body>
    </html>
  );
}
