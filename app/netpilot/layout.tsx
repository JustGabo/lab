import type { Metadata } from "next";
import {
    Dancing_Script,
    Geist,
    Montserrat,
    Playfair_Display,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-montserrat",
});

const geist = Geist({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-geist",
});

const playfair = Playfair_Display({
    subsets: ["cyrillic"],
});

const dancingScript = Dancing_Script({
    subsets: ["latin"],
    variable: "--font-dancing-script",
});

export const metadata: Metadata = {
    title: "Gallery",
    description: "Gallery of my projects",
};

export default function NetPilotRoot({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
            <div
                className={`${geist.className}  antialiased`}
            >
                <Analytics />
                {children}
            </div>
    );
}
