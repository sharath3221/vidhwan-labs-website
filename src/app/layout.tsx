import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AiChatbotWidget } from "@/components/chat/AiChatbotWidget";
import { PageJourneyTransition } from "@/components/navigation/PageJourneyTransition";

export const viewport: Viewport = {
  themeColor: "#0B1220",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Vidhwan Labs — Think. Experiment. Innovate.",
    template: "%s | Vidhwan Labs",
  },
  description:
    "Official innovation brand of Vidhwan Techno Solution. Building intelligent applications, adaptive AI coaching systems, and transformative digital experiences.",
  keywords: [
    "Vidhwan Labs",
    "Vidhwan Techno Solution",
    "AI Coaching Platform",
    "Artificial Intelligence",
    "Student Development",
    "Technical Training",
    "HR Consulting",
    "Machine Learning",
  ],
  authors: [{ name: "Vidhwan Labs", url: "https://vidhwanlabs.com" }],
  creator: "Vidhwan Techno Solution",
  publisher: "Vidhwan Techno Solution",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://vidhwanlabs.com"),
  openGraph: {
    title: "Vidhwan Labs — Think. Experiment. Innovate.",
    description:
      "An innovation brand of Vidhwan Techno Solution. Engineering intelligent AI coaching solutions and modern digital experiences.",
    url: "https://vidhwanlabs.com",
    siteName: "Vidhwan Labs",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-midnight-900 text-slate-100 font-sans antialiased selection:bg-brand-cyan selection:text-midnight-950">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-brand-cyan text-midnight-950 font-semibold rounded-md shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <PageJourneyTransition />
        <Footer />
        <AiChatbotWidget />
      </body>
    </html>
  );
}
