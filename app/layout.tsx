import type { Metadata } from "next";
import { headers } from "next/headers";
import CinematicGate from "./CinematicGate";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title: "ENAC 3-Day Innovation & Entrepreneurship Fest — Where Innovation Meets Magic",
    description: "Explore ENAC's three-day programme of innovation, entrepreneurship, technical learning, pitching, a 30-hour hackathon and student engagement at CURAJ.",
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
    },
    openGraph: {
      title: "ENAC 3-Day Innovation & Entrepreneurship Fest",
      description: "Where innovation meets magic: three days of technical learning, startup culture, pitching, prototyping and student engagement at CURAJ.",
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1672, height: 941, alt: "Moonlit wizarding academy and owl post invitation for ENAC's three-day innovation fest" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "ENAC 3-Day Innovation & Entrepreneurship Fest",
      description: "A three-day programme of innovation, entrepreneurship, pitching, prototyping and student engagement at CURAJ.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><CinematicGate>{children}</CinematicGate></body>
    </html>
  );
}
