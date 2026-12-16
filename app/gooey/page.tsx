"use client";

import type { CSSProperties } from "react";
import GooeyNav from "@/components/GooeyNav";

const lightFrameStyle = {
    "--gn-frame": "#ffffff",
    "--gn-frame-edge": "rgba(17, 17, 17, 0.08)",
    "--gn-frame-highlight": "rgba(255, 255, 255, 0.9)",
    "--gn-frame-shadow": "none",
} as CSSProperties;

const items = [
    { label: "Index", href: "#" },
    { label: "Studies", href: "#" },
    { label: "Materials", href: "#" },
    { label: "Notes", href: "#" },
    { label: "Visit", href: "#" },
];

export default function GooeyPage() {
    return (
        <main className="grid h-dvh place-items-center bg-[#0c0c0c] text-[#fafafa]">
            <GooeyNav
                items={items}
                initialActiveIndex={0}
                theme="light"
                color="#111111"
                colors={["#2f5bff", "#8aa4ff"]}
                style={lightFrameStyle}
                size="md"
                frame
                particleCount={11}
                spread={12}
                animationTime={520}
                timeVariance={200}
                gooeyness={0.7}
                wobble={0.2}
                hoverEffect
            />
        </main>
    );
}
