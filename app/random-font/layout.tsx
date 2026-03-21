import {
    Montserrat,
    Orbitron,
    Playfair_Display,
    Roboto,
    Bodoni_Moda
} from "next/font/google";

// const orbitron = Orbitron({
//     subsets: ["latin"],
//     variable: "--font-orbitron",
// });

import {} from "next/font/google";

export const bodoni_moda = Bodoni_Moda({
    subsets: ["latin"],
    weight: ["400", "800"],
});

export const roboto = Roboto({
    subsets: ["latin"],
    weight: ["400", "800"],
});

export const orbitron = Orbitron({
    subsets: ["latin"],
    weight: ["400", "800"],
});

export const montserrat = Montserrat({
    subsets: ["latin"],
    weight: ["400", "800"],
});

export const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["400", "800"],
});

export default function RandomFontLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="antialiased">
            {children}
        </div>
    );
}
