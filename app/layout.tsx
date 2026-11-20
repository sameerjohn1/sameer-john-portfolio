import type { Metadata } from "next";
import "@fontsource/geist-sans/400.css";
import "@fontsource/geist-sans/700.css";
import "./globals.css";
import { AppThemeProvider } from "@/components/AppThemeProvider";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://sameer-john-portfolio.vercel.app"),
  title: "Sameer John | Full Stack Developer (React.js, Next.js)",
  description:
    "Frontend-focused Full Stack Developer with 2+ years of experience building SaaS and e-commerce apps with React, Next.js, TypeScript and Node.js. Open to work.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sameer John | Full Stack Developer (React.js, Next.js)",
    description:
      "Fast, scalable SaaS and e-commerce apps with React.js, Next.js, TypeScript, Node.js and MongoDB. Cut unnecessary re-renders by ~40% in production.",
    url: "/",
    siteName: "Sameer John Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sameer John | Full Stack Developer (React.js, Next.js)",
    description:
      "Frontend-focused Full Stack Developer building SaaS and e-commerce apps with React, Next.js, TypeScript and Node.js.",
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
