import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "Gallery",
  description: "Gallery of my projects",
};

export default function SyntraRoot({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <div
        className={`${inter.className} antialiased`}
      >
        <Analytics />
        {children}
      </div>
  );
}
