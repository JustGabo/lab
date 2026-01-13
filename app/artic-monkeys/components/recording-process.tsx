"use client";
import Image from "next/image";
import React, { useState } from "react";

const RecordingProcess = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div className="px-8 py-16 bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Title and Subtitle */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#505050] mb-4">
                        Milestones that shaped history
                    </h2>
                    <p className="text-lg text-[#505050]/80 max-w-2xl mx-auto">
                        From Sheffield to global stardom, Arctic Monkeys have
                        broken records and redefined indie rock, one milestone
                        at a time.
                    </p>
                </div>

                {/* Main Layout: Milestones around Central Image */}
                <div className="grid grid-cols-4 gap-8 items-start">
                    {/* Milestone 1 - Left side */}
                    <div className="flex flex-col gap-1 justify-center items-center h-full">
                        {/* <div className="lg:text-2xl font-bold text-[#505050]/20">2006</div> */}
                        <div className="flex text-sm font-medium text-[#505050] flex-col gap-1 items-center">
                            <p>
                                (1)
                            </p>
                            <h3 className="">
                                Record-Breaking Debut
                            </h3>
                        </div>
                        {
                            /* <p className="text-[#505050]/70 text-sm font-medium leading-relaxed">
                                "Whatever People Say I Am, That's What I'm Not" became the
                                fastest-selling debut album in UK history, selling over 360,000
                                copies in its first week.
                            </p> */
                        }
                    </div>

                    {/* Central Image with Milestone 2 - Center */}
                    <div
                        onMouseEnter={() => {
                            setIsHovered(true);
                        }}
                        onMouseLeave={() => {
                            setIsHovered(false);
                        }}
                        className="relative  w-full rounded-lg overflow-hidden"
                    >
                        <div className="relative w-full h-[500px] md:h-[400px]">
                            <Image
                                src="/artic-monkeys/am-hero-1.png"
                                alt="Arctic Monkeys performing"
                                fill
                                className={`object-cover grayscale-100 transition-all duration-300 ${
                                    isHovered ? "opacity-100" : "opacity-0"
                                }`}
                            />
                        </div>

                        {/* Overlay with plus indicator */}

                        {/* Milestone 2 Text Overlay - positioned above center */}
                        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2">
                            <div className="flex flex-col px-6 py-2 rounded-lg">
                                <span className="text-sm font-medium text-[#505050]">
                                    (2)
                                </span>
                                <span className="text-sm font-medium text-[#505050]">
                                    Global Breakthrough
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Milestones 3 & 4 - Right side */}
                    {/* Milestone 3 - Right Top */}
                    <div className="flex flex-col gap-1 justify-start">
                        <div className="lg:text-2xl font-bold text-[#505050]/20">
                            2018
                        </div>
                        <h3 className="text-xl md:text-lg font-semibold text-[#505050]">
                            (3) Vinyl Record
                        </h3>
                        <p className="text-[#505050]/70 text-sm font-medium leading-relaxed">
                            "Tranquility Base Hotel & Casino" sold 24,500 vinyl
                            copies in its first week, the fastest-selling vinyl
                            in 25 years in the UK.
                        </p>
                    </div>

                    {/* Milestone 4 - Right Bottom */}
                    <div className="flex flex-col gap-1 justify-start">
                        <div className="lg:text-2xl font-bold text-[#505050]/20">
                            2002
                        </div>
                        <h3 className="text-xl md:text-lg font-semibold text-[#505050]">
                            (4) The Beginning
                        </h3>
                        <p className="text-[#505050]/70 text-sm font-medium leading-relaxed">
                            Formed in High Green, Sheffield, by Alex Turner,
                            Jamie Cook, Nick O'Malley, and Matt Helders,
                            starting their journey from local gigs to worldwide
                            fame.
                        </p>
                    </div>
                </div>

                {/* Milestone 2 Description - Below the image */}
                <div className="max-w-3xl mx-auto mt-8 text-center">
                    <p className="text-[#505050] text-base md:text-lg">
                        In 2013, "AM" became their most successful album,
                        featuring hits like "Do I Wanna Know?" and "R U Mine?",
                        earning critical acclaim and establishing them as one of
                        the defining bands of the 2010s.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RecordingProcess;
