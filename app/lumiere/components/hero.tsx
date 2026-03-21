"use client";

import React from "react";
import {
    ArrowRight,
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import LightRays from "./LightRays";

const NAV_LINKS = [
    { label: "Shop", href: "#shop" },
    { label: "About", href: "#about" },
    { label: "Science", href: "#science" },
    { label: "Contact", href: "#contact" },
];

const FEATURES = [
    {
        title: "Designed for Clarity",
        description:
            "Every beam is tuned to reveal form and detail without harshness or glare.",
    },
    {
        title: "Calibrated for Life",
        description:
            "Light that supports focus by day and rest by night, in rhythm with you.",
    },
    {
        title: "Made for Real Spaces",
        description:
            "Created to transform how you see and feel in your environment.",
    },
];

const LightHero = () => {
    // const mouseX = {
    //     x: motionValue(0),
    // }

    // const mouseLight = useTransform(mouseX.x, [0, 100], [0, 100]);

    // const handleMouseMove = (e: MouseEvent) => {
    //     // const { innerWidth } = window;
    //     const { clientX } = e;
    //     // Normaliza: 0 (izquierda), 100 (derecha)
    //     const percent = clientX;
    //     console.log(percent);
    //     mouseX.x.set(percent);
    // }

    // useEffect(() => {
    //     window.addEventListener("mousemove", handleMouseMove);
    //     return () => window.removeEventListener("mousemove", handleMouseMove);
    // }, []);

    return (
        <section
            className="relative w-full min-h-screen overflow-hidden flex flex-col bg-gradient-to-b from-[#1e1e1e] from-40% to-[#000000]"
            // style={{
            //     background: `
            //     linear-gradient(to bottom, #1e1e1e 0%, black 25%, black 100%)
            // `,
            // }}
        >
            <LightRays
                raysOrigin="top-center"
                raysColor="#ffffff"
                raysSpeed={1}
                lightSpread={2}
                rayLength={3}
                followMouse={true}
                mouseInfluence={0.1}
                noiseAmount={0}
                distortion={0}
                className="custom-rays"
                pulsating={false}
                fadeDistance={1}
            />

            <nav className="absolute top-0 bh-[#e1e1e1] left-0 right-0 z-20 flex items-center justify-between px-6 md:px-12 lg:px-16 py-5 md:pt-7">
                <a
                    href="#"
                    className="font-medium text-xl md:text-2xl tracking-tight bg-gradient-to-bl from-white to-white/50 bg-clip-text text-transparent"
                >
                    Lumière
                </a>
                <div className="flex items-center gap-8 md:gap-10">
                    {NAV_LINKS.map(({ label, href }) => (
                        <a
                            key={label}
                            href={href}
                            className="text-white/80 hover:text-neutral-400 text-sm font-medium transition-colors"
                        >
                            {label}
                        </a>
                    ))}                    
                    <a
                        href="#explore"
                        className="inline-flex items-center gap-2 w-fit px-6 py-3.5 rounded-3xl bg-white/10 hover:bg-white/10 text-white font-medium text-sm tracking-wide transition-all duration-300 bg-gradient-to-br from-black/10 to-black/50 "
                    >
                        <p className="bg-gradient-to-br flex items-center gap-2 from-white to-white/50 bg-clip-text text-transparent">
                            Shop Now
                            <ArrowUpRight
                                className="w-4 h-4 text-white"
                                aria-hidden
                            />
                        </p>
                    </a>
                </div>
            </nav>

            <div className="flex flex-col justify-between w-full h-screen absolute top-0 left-0">
                <div className="relative flex-1 flex flex-col justify-center pt-24 pb-8 px-6 md:px-12 lg:px-16 max-w-4xl">
                    <h1
                        style={{
                            background:
                                `linear-gradient(to right, rgba(255,255,255,0.45), rgba(255,255,255,1))`,
                            // WebkitBackgroundClip: "text",
                            backgroundClip: "text",
                            color: "transparent",
                        }}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight drop-shadow-lg leading-[1.1] bg-clip-text text-transparent"
                    >
                        <span className="block">Light, Crafted</span>
                        <span className="block">with Intention</span>
                    </h1>
                    <a
                        href="#explore"
                        className="mt-8 inline-flex items-center gap-2 w-fit px-6 py-3.5 rounded-3xl bg-white/15 hover:bg-white/10 text-white font-medium text-sm tracking-wide transition-all duration-300 bg-gradient-to-bl from-black/10 to-black/60 "
                    >
                        <p className="bg-gradient-to-bl flex items-center gap-2 from-white to-white/50 bg-clip-text text-transparent">
                            Explore the Collection
                            <ArrowRight
                                className="w-4 h-4 text-white/80"
                                aria-hidden
                            />
                        </p>
                    </a>
                </div>

                <div className="relative z-10">
                    <div
                        className="w-full h-full top-0 left-0 z-10 absolute pointer-events-none"
                        style={{
                            background: `
                                linear-gradient(to bottom, transparent 0%, transparent 65%, black 100%)
                            `,
                        }}
                    >
                    </div>
                    <div className="grid grid-cols-1 w-[75%] md:grid-cols-3 gap-8 md:gap-12 px-6 md:px-12 lg:px-16 py-8 md:py-10">
                        {FEATURES.map((item, i) => (
                            <div
                                key={i}
                                className="border-t px-4 border-white/30 pt-6 -mt-px"
                            >
                                <h2 className="text-lg font-medium text-white mb-2">
                                    {item.title}
                                </h2>
                                <p className="text-sm text-white/80 font-light leading-relaxed max-w-sm">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="absolute right-6 md:right-12 lg:right-16 top-1/2 -translate-y-1/2 flex items-center gap-1 text-white/60">
                        <button
                            type="button"
                            className="p-2 hover:text-white transition-colors"
                            aria-label="Previous"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            type="button"
                            className="p-2 hover:text-white transition-colors"
                            aria-label="Next"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LightHero;
