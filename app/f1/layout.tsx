import type { Metadata } from "next";
import {Orbitron} from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

export const metadata: Metadata = {
  title: "F1",
  description: "F1 of my projects",
};

export default function F1Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className={`${orbitron.className} antialiased`}>{children}</div>;
}
