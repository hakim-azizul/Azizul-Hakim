import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import SmoothScrollProvider from "@/components/providers/smooth-scroll-provider";
import { Toaster } from "@/components/ui/toaster";
import { CircuitBackground } from "@/components/ui/circuit-background";
import Footer from "@/components/page/Footer";
import Navbar from "@/components/page/Navbar";
import { hero } from "@/data/hero";
import { socials } from "@/data/socials";

const siteUrl = socials.siteUrl;
const description = hero.pitch;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Azizul Hakim | Junior Full-Stack Web Developer",
    template: "%s | Azizul Hakim",
  },
  description,
  keywords: [
    "Next.js",
    "React",
    "TypeScript",
    "MongoDB",
    "Express.js",
    "Tailwind CSS",
    "Stripe",
    "Better Auth",
    "Gemini API",
    "JavaScript",
    "HTML5",
    "CSS3",
  ],
  authors: [{ name: socials.name, url: siteUrl }],
  creator: socials.name,
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: socials.name,
    title: "Azizul Hakim | Junior Full-Stack Web Developer",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Azizul Hakim | Junior Full-Stack Web Developer",
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0B",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: socials.name,
  jobTitle: socials.role,
  url: siteUrl,
  sameAs: [socials.github.href, socials.linkedin.href],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "MongoDB",
    "Express.js",
    "Tailwind CSS",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Al-Azhar University, Egypt",
  },
};

const jsonLd = JSON.stringify(personSchema).replace(/</g, "\\u003c");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <CircuitBackground />
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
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
