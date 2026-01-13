import type { Metadata } from "next";
import { Geist, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const playfair = Playfair_Display({
  subsets: ["cyrillic"],
});

export const metadata: Metadata = {
  title: "Gallery",
  description: "Gallery of my projects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.className} antialiased`}
      >
        <Analytics />
        {children}
      </body>
    </html>
  );
}
