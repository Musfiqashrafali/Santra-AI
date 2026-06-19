import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Global3DField } from "@/components/shared/global-3d-field";
import { Providers } from "@/app/providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
  adjustFontFallback: true,
});

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SANTRA AI | Startup Intelligence Operating System",
  description:
    "SANTRA AI helps founders and GTM teams validate ideas, analyze competitors, generate launch strategy, and execute growth roadmaps.",
  openGraph: {
    title: "SANTRA AI",
    description:
      "Turn startup ideas into actionable intelligence with validation, competitor analysis, GTM planning, and founder execution roadmaps.",
    type: "website",
    siteName: "SANTRA AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "SANTRA AI",
    description:
      "Startup intelligence for founders and GTM teams - validation, competition, GTM, and action plans.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className={`${inter.variable} ${displayFont.variable} font-sans antialiased`}>
        <Providers>
          <Global3DField />
          {children}
        </Providers>
      </body>
    </html>
  );
}
