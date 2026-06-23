import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dhairya Kuchhal — LLM Reasoning & Mechanistic Interpretability",
  description:
    "Research portfolio of Dhairya Kuchhal. Reasoning stability, causal interventions, and mechanistic interpretability of large language models. ICML 2026.",
  openGraph: {
    title: "Dhairya Kuchhal — LLM Reasoning & Mechanistic Interpretability",
    description:
      "Research on reasoning stability, causal circuits, and interpretable ML. Catch me at ICML 2026.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
