"use client";

import React from "react";

const TRUSTED_LOGOS = [
    { name: "Company A" },
    { name: "Company B" },
    { name: "Company C" },
    { name: "Company D" },
];

const NetPilotHero = () => {
    return (
        <section className="relative w-full pointer-events-none min-h-screen flex flex-col items-center justify-center gap-10 px-6 py-20 text-center">
            <div className="absolute top-0 left-0 w-full h-full bg-black/25 z-10 pointer-events-none"/>
            <div className="flex flex-col items-center z-50 justify-center gap-5">
                <h1 className="text-4xl sm:text-5xl text-white w-[60%] font-bold tracking-tight mx-auto leading-none">
                    {/* Your internet,
                    managed by AI. */}
                    <br />
                        Next-gen network automation for your home or business.
                    <span className="block font-normal  mt-2">
                    </span>
                </h1>

                <p className="text-lg text-white/90 max-w-2xl mx-auto font-normal">
                    Optimize speed, troubleshoot issues, and take control—all
                    from one dashboard.
                </p>

                <div className="flex flex-wrap items-center pointer-events-auto z-50 justify-center gap-4">
                    <a
                        href="#"
                        className="inline-flex items-center justify-center text-sm rounded-lg px-8 py-3 font-medium bg-neutral-300 text-black transition-opacity hover:opacity-90"
                    >
                        Get started
                    </a>
                    <a
                        href="#"
                        className="inline-flex items-center backdrop-blur-sm bg-white/20  justify-center text-sm rounded-lg px-8 py-3 font-medium text-white transition-opacity hover:opacity-90"
                    >
                        See how it works
                    </a>
                </div>
            </div>

            <div className="flex flex-col items-center z-50 gap-3">
                <p className="text-sm text-neutral-300 font-normal">
                    Trusted by 30+ companies
                </p>
                <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-14">
                    {TRUSTED_LOGOS.map(({ name }) => (
                        <span
                            key={name}
                            className="text-sm text-neutral-400 font-medium"
                            aria-hidden
                        >
                            {name}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default NetPilotHero;
