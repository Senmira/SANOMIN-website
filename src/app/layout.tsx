import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SANOMIN - Preschool & Day Care | Nurturing Young Minds",
  description: "SANOMIN provides exceptional preschool and daycare services. We nurture young minds through play-based learning, creative activities, and a safe, loving environment for children aged 6 months to 6 years.",
  keywords: ["preschool", "daycare", "childcare", "early education", "nursery", "SANOMIN", "kids learning", "play school"],
  authors: [{ name: "SANOMIN Team" }],
  openGraph: {
    title: "SANOMIN - Preschool & Day Care",
    description: "Nurturing young minds through play-based learning in a safe, loving environment",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
