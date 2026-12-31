import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LimitPinchZoom } from "@/components/layout/limit-pinch-zoom";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { ThemeProvider } from "@/components/providers/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anurag Rawat",
  description: "Personal portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-foreground antialiased`}
      >
        <ThemeProvider>
          <LimitPinchZoom />
          {/* Cuts the full-width lines at the window edge: no sideways scrollbar */}
          <div className="overflow-x-clip">
            <div className="mx-auto min-h-screen w-full max-w-[780px] border-x border-line">
              <Header />

              <main>{children}</main>

              <Footer />
            </div>
          </div>
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}