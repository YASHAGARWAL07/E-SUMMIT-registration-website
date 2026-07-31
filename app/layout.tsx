import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "ENAC E-Summit 2026 — Where Innovation Meets Magic",
    description: "Enter an original wizarding academy for three spellbinding days of innovation, entrepreneurship, competitions and student creativity at CURAJ.",
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
    openGraph: {
      title: "ENAC E-Summit 2026 — Where Innovation Meets Magic",
      description: "A three-day wizarding festival of innovation, entrepreneurship and national student talent at CURAJ.",
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1672, height: 941, alt: "ENAC E-Summit 2026 moonlit wizarding academy and owl post invitation" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "ENAC E-Summit 2026 — Where Innovation Meets Magic",
      description: "A spellbinding national festival for India’s student builders, founders and visionaries.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
