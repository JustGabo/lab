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
            <div
                className="pointer-events-none absolute inset-0 z-10"
                style={{
                    background:
                        "radial-gradient(ellipse 80% 58% at 50% 40%, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.72) 36%, rgba(0,0,0,0.2) 62%, transparent 80%)",
                }}
            />
            <div className="relative z-20 flex flex-col items-center justify-center gap-5">
                <h1 className="mx-auto w-[60%] text-4xl font-bold leading-none tracking-tight text-white sm:text-5xl">
                    Next-gen network automation for your home or business.
                </h1>

                <p className="mx-auto max-w-2xl text-lg font-normal text-white/80">
                    Optimize speed, troubleshoot issues, and take control—all
                    from one dashboard.
                </p>

                <div className="pointer-events-auto z-20 flex flex-wrap items-center justify-center gap-6">
                    <a
                        href="#"
                        className="inline-flex items-center justify-center rounded-lg border border-white bg-white px-8 py-3 text-sm font-medium text-black transition-opacity hover:opacity-90"
                    >
                        Get started
                    </a>
                    <a
                        href="#"
                        className="text-sm text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline"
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
