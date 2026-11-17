import type { Metadata } from "next";
import "@fontsource/geist-sans/400.css";
import "@fontsource/geist-sans/700.css";
import "./globals.css";
import { AppThemeProvider } from "@/components/AppThemeProvider";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Sameer John | Frontend & MERN Developer (React.js, Next.js)",
  description:
    "Frontend & MERN Developer (2+ years) building fast, scalable web apps with React, Next.js, Node.js and MongoDB. Cut unnecessary re-renders by ~40% in production.",
  openGraph: {
    title: "Sameer John | Frontend & MERN Developer",
    description:
      "Fast, scalable web apps for SaaS and e-commerce with React.js, Next.js, Node.js and MongoDB.",
    url: "https://sameer-john-portfolio.vercel.app/",
    type: "website",
  },
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppThemeProvider>{children}</AppThemeProvider>

        <Script
          src="https://ai-customer-support-b4dw.vercel.app/chatBot.js"
          data-owner-id="usr_110976091308425731"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
