import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EDİX — Coming Soon",
  description: "EDİX yakında burada. Minimal ve şık bir deneyim yakında.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "EDİX — Coming Soon",
    description: "EDİX yakında burada. Minimal ve şık bir deneyim yakında.",
    siteName: "EDİX",
  },
  twitter: {
    card: "summary",
    title: "EDİX — Coming Soon",
    description: "EDİX yakında burada. Minimal ve şık bir deneyim yakında.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
