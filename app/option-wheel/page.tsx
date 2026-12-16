"use client";

import OptionWheel from "@/components/OptionWheel";

const styles = [
    "Minimalist",
    "Streetwear",
    "Vintage",
    "Formal",
    "Casual",
    "Sporty",
    "Old Money",
    "Dark Academia",
    "Light Academia",
    "Grunge",
    "Preppy",
    "Bohemian",
    "Coquette",
    "Techwear",
    "Y2K",
    "Quiet Luxury",
    "Punk",
    "Avant-Garde",
    "Cottagecore",
    "Workwear",
    "Gorpcore",
    "Normcore",
    "Business Casual",
    "Retro",
    "Gothic",
    "Indie Sleaze",
    "Scandinavian",
    "Coastal Grandmother",
    "Biker",
    "Military-Inspired",
];

export default function OptionWheelPage() {
    return (
        <main className="h-dvh overflow-hidden bg-[#0c0c0c]">
            <OptionWheel
                items={styles}
                defaultSelected={2}
                textColor="#646464"
                activeColor="#dddddd"
                side="left"
                fontSize={3}
                spacing={1.5}
                curve={1.7}
                tilt={6}
                blur={2}
                fade={0.23}
                smoothing={300}
                inset={90}
                loop
                draggable
                onChange={(index, item) => console.log(index, item)}
            />
        </main>
    );
}
