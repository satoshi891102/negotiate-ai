import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NegotiateAI — Practice Any Negotiation",
  description: "Free interactive negotiation simulator. Practice salary negotiations, rent reductions, car purchases, and more against realistic AI opponents. Get scored and improve your skills.",
  keywords: ["negotiation", "practice", "salary negotiation", "negotiation skills", "negotiation simulator"],
  openGraph: {
    title: "NegotiateAI — Practice Any Negotiation",
    description: "Free negotiation simulator with realistic AI opponents. Practice salary, rent, car, and bill negotiations.",
    type: "website",
    url: "https://negotiate-ai.vercel.app",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NegotiateAI — Practice Any Negotiation",
    description: "Free negotiation simulator with realistic AI opponents.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
