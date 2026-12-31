import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { LimitPinchZoom } from "@/components/layout/limit-pinch-zoom";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { FullWidthLine } from "@/components/sections/projects";
import { searchEntries } from "@/lib/search-entries";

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
              {/* Empty space at the start of the page, like the one that ends the footer.
                  mb-4 leaves the gap between the double lines */}
              <div aria-hidden="true" className="relative mb-4 h-28">
                <FullWidthLine className="bottom-0" />
              </div>

              <Header searchEntries={searchEntries} />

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