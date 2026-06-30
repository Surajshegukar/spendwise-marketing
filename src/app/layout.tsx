import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://spendwise.ai"),
  title: "SpendWise — Your AI Personal Finance Assistant",
  description: "Track expenses, analyze spending, manage budgets, and master your personal finance with the premium AI-powered assistant trusted by thousands. SpendWise is the future of wealth management.",
  keywords: ["personal finance", "AI finance assistant", "spendwise", "budget tracker", "expense manager", "smart finance", "fintech landing page"],
  openGraph: {
    title: "SpendWise — Your AI Personal Finance Assistant",
    description: "Track expenses, analyze spending, manage budgets, and master your personal finance with the premium AI-powered assistant trusted by thousands.",
    url: "https://spendwise.ai",
    siteName: "SpendWise",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SpendWise AI Finance",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SpendWise — Your AI Personal Finance Assistant",
    description: "Track expenses, analyze spending, manage budgets, and master your personal finance with the premium AI-powered assistant.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${plusJakartaSans.variable} antialiased scroll-smooth`}>
      <body className="bg-white min-h-screen text-dark relative bg-grid-dots overflow-x-hidden selection:bg-primary/50 selection:text-dark">
        {/* Noise overlay */}
        <div className="noise-overlay" />
        
        {/* Subtle background radial glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow -z-10" />
        <div className="absolute top-[1200px] right-1/4 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[140px] pointer-events-none -z-10" />
        <div className="absolute top-[2800px] left-1/3 w-[550px] h-[550px] bg-primary/8 rounded-full blur-[130px] pointer-events-none -z-10" />
        
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
