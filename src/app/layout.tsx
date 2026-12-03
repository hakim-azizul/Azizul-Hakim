import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import SmoothScrollProvider from "@/components/providers/smooth-scroll-provider";
import { Toaster } from "@/components/ui/toaster";
import Footer from "@/components/page/Footer";
import Navbar from "@/components/page/Navbar";

export const metadata: Metadata = {
  title: "Azizul Hakim — Full-Stack Web Developer",
  description:
    "Personal portfolio of Azizul Hakim, a Junior Full-Stack Web Developer focused on React, Next.js, TypeScript, and MongoDB.",
  applicationName: "Azizul Hakim — Portfolio",
  openGraph: {
    title: "Azizul Hakim — Full-Stack Web Developer",
    description:
      "Personal portfolio of Azizul Hakim, a Junior Full-Stack Web Developer focused on React, Next.js, TypeScript, and MongoDB.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Azizul Hakim — Full-Stack Web Developer",
    description: "Junior Full-Stack Web Developer building modern, responsive web applications.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute inset-0 bg-grid opacity-60" />
          <div className="absolute inset-0 bg-noise opacity-[0.025]" />
        </div>

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <div className="relative z-10 flex min-h-full flex-col">
              <Navbar />
              {children}
              <Footer />
            </div>
          </SmoothScrollProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
