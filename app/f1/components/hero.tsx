import React from "react";
import Image from "next/image";
import Link from "next/link";
import F1Lines from "./svg-line";

const champions = [
    { champion: "Max Verstappen", year: 2024, circuit: "Qatar" },
    { champion: "Max Verstappen", year: 2023, circuit: "Qatar" },
    { champion: "Max Verstappen", year: 2022, circuit: "Japan" },
    { champion: "Max Verstappen", year: 2021, circuit: "Abu Dhabi" },
    { champion: "Lewis Hamilton", year: 2020, circuit: "Turkey" },
    { champion: "Lewis Hamilton", year: 2019, circuit: "Austin" },
    { champion: "Lewis Hamilton", year: 2018, circuit: "Mexico" },
];

const Hero = () => {
    return (
        <div className="w-full  bg-transparent text">
            <div className="absolute w-full h-[220vh] z-40 bg-black/40" />
            {/* Main Content Section */}
            <div className="w-full bg-transparent lg:h-[120vh] mb-[100vh] flex flex-col gap-[40vh]  mx-auto px-8 md:px-12 lg:px-20 py-16 md:pt-32">
                {/* Top Section with Title and Info */}
                <div className="grid z-50  grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12">
                    {/* Left: Title and Project Info */}
                    <div className="flex z-50 flex-col gap-6">
                        {/* Main Title */}
                        <div className="flex flex-col">
                            <h1 className="text-6xl h1 md:text-7xl lg:text-[7.5vw] font-medium leading-tight mb-2">
                                FORMULA
                            </h1>
                            <p className="text-2xl h1 md:text-[3vw] leading-none font-orbitron mb-6">
                                001
                            </p>
                            <h2 className="text-4xl  md:text-[4.2vw] font-orbitron leading-tight">
                                COLLECTION
                            </h2>
                        </div>

                        {/* Project Info */}
                        <div className="flex flex-col md:flex-row gap-8 md:gap-12 text-sm">
                            <div className="flex flex-col gap-3">
                                <p className="uppercase h1 tracking-wider font-semibold">
                                    CATEGORY
                                </p>
                                <p className="text-gray-300 h1">
                                    FURNITURE & HOME
                                </p>
                                <p className="uppercase tracking-wider h1 font-semibold mt-4">
                                    DESIGNER
                                </p>
                                <p className="text-gray-300 h1">
                                    SHELTER STUDIO
                                </p>
                            </div>
                            <div className="flex flex-col gap-3">
                                <p className="uppercase  h1 tracking-wider font-semibold">
                                    CREATIVE DIRECTOR
                                </p>
                                <p className="text-gray-300 h1">SHELTER TEAM</p>
                                <p className="uppercase h1 tracking-wider font-semibold mt-4">
                                    PHOTOGRAPHY
                                </p>
                                <p className="text-gray-300 h1">
                                    SHELTER STUDIO
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Image Preview and Link */}
                    <div className="flex flex-col relative">
                        <Link
                            href="/collection"
                            className="text-sm uppercase absolute bottom-0 right-3 tracking-wider font-semibold hover:underline transition-all"
                        >
                            VIEW COLLECTION
                        </Link>
                    </div>
                </div>

                {/* Description Section */}
                <div className="max-w-4xl z-50 mx-auto mb-12 relative">
                    <p className="text-sm md:text-base tracking-wider font- leading-relaxed text-center text-gray-200">
                        THIS PROJECT IS A DIGITAL HUB DEDICATED TO THE WORLD OF
                        FORMULA 1 — EXPLORE DEEP DIVES INTO THE SPORT'S HISTORY,
                        TEAMS, DRIVERS, AND TECHNOLOGY. DISCOVER CURATED CONTENT
                        THAT CELEBRATES THE PASSION, PRECISION, AND INNOVATION
                        THAT DEFINE F1. WHETHER YOU’RE A CASUAL FAN OR A DEVOTED
                        ENTHUSIAST, THIS WEBSITE BRINGS YOU CLOSER TO THE HEART
                        OF RACING.
                    </p>
                    <Link
                        href="/story"
                        className="absolute right-0 bottom-0 text-sm uppercase tracking-wider font-semibold hover:underline transition-all"
                    >
                        WATCH STORY
                    </Link>
                </div>
            </div>

            <div className="w-full h-screen px-10 overflow-hidden relative z-50 bg-white">
                {/* SVG embebido desde /f1/hero.svg */}
                <h3 className="absolute top-8 left-5 text-xs tracking-wider font-medium uppercase text-gray-700">Formula 1 - Championship</h3>
                <div className="flex items-center absolute top-48  -z-10 -left-[60px] justify-center h-full">
                    <object
                        type="image/svg+xml"
                        data="/f1/hero.svg"
                        className="w-full h-[115vh]"
                        aria-label="F1 Hero SVG"
                    >
                        {/* fallback por si el SVG no se carga */}
                        <img
                            src="/f1/fsvg5.svg"
                            alt="F1 Hero SVG"
                            className="w-full h-full"
                        />
                    </object>
                </div>

                <div className="absolute top-20 z-20 -left-[39vw] h-[115vh] w-full">
                    <F1Lines />
                </div>

                <div className="w-full h-full flex flex-col items-end justify-end relative">
                    <div className="w-[50%] h-auto flex flex-col justify-center py-10">
                        <p className="text-sm md:text-base w-[75%] tracking-wide text-gray-700 leading-relaxed text-right max-w-xl ml-auto mb-12">
                            Recent world champions define an era of dominance
                            and rivalry. Here, the driver, the year, and the
                            circuit where the title was sealed.
                        </p>
                        <div className="space-y-0">
                            {champions.map((item) => (
                                <div
                                    key={`${item.champion}-${item.year}`}
                                    className="flex items-baseline justify-between gap-6 py-4 border-b border-gray-300 text-sm md:text-sm"
                                >
                                    <span className="font-semibold text-gray-900">
                                        {item.champion}
                                    </span>
                                    <span className="text-gray-600 tabular-nums">
                                        {item.year} · {item.circuit}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* <div className="w-full py-5 flex justify-center items-center relative border-t">
                        <div className="flex justify-between items-center w-full px-8 md:px-12 lg:px-20">
                            <span className="text-xs font-medium tracking-wider text-gray-700 uppercase">
                                Formula 1
                            </span>
                            <span className="text-xs font-medium tracking-wider text-gray-700 uppercase">
                                Racing Heritage
                            </span>
                        </div>
                    </div> */}
                </div>
            </div>

            {/* Bottom Full-Width Image */}
            <div className="fixed -z-10 w-full h-screen bottom-0">
                <div className="w-full h-full relative">
                    <Image
                        src="/f1/heroImg3.jpg"
                        alt="Shelter Interior"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </div>
    );
};

export default Hero;
