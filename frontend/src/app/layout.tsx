import type { Metadata } from "next";
import "./globals.css";
<meta name="apple-mobile-web-app-title" content="Slotify" />

export const metadata: Metadata = {
  title: "Slotify - AI Powered SaaS",
  description: "Social media content generation made easy with AI.",
   icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon1.png", type: "image/png"},
      { url: "/icon0.svg", type: "image/svg+xml"}, 
    ],
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
};




export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
