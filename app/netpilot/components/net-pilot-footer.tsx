"use client";

import React from "react";
import ShinyText from "./shiny-footer-text";

const FOOTER_LINKS = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Features", href: "#features" },
    { label: "Blog", href: "#blog" },
];

const FOOTER_LINKS_2 = [
    { label: "Terms & Conditions", href: "#terms" },
    { label: "Privacy Policy", href: "#privacy" },
];

const NetPilotFooter = () => {
    return (
        <footer className="relative z-10 w-full px-6 pt-20 pb-10 text-center">
            <div className="absolute top-0 left-0 w-full h-full bg-black/25 z-10 pointer-events-none" />

            <div className="mx-auto max-w-7xl flex flex-col gap-10">
                <div className="mb-14">
                    <p className="text-sm md:text-lg font-medium uppercase tracking-wider text-white/60">
                        {/* Let&apos;s connect */}
                        <ShinyText
                            text="Let&apos;s connect"
                            speed={2}
                            delay={0}
                            color="#ffffff"
                            shineColor="#e12abf"
                            spread={120}
                            direction="left"
                            yoyo={false}
                            pauseOnHover={false}
                            disabled={false}
                        />
                    </p>
                    <a
                        href="#contact"
                        className="mt-2 inline-block text-3xl font-bold uppercase tracking-tight text-white transition-opacity hover:opacity-90 md:text-7xl "
                    >
                        <span className="border-b-4 border-white">
                            Drop us a line
                        </span>
                    </a>
                </div>

                <div className="flex flex-col">
                    <nav
                        className="mb-14 flex w-[75%] mx-auto justify-between"
                        aria-label="Footer navigation"
                    >
                        <ul className="flex flex-wrap  items-center justify-center gap-6 text-sm font-medium uppercase tracking-wider text-white/70 sm:gap-8">
                            {FOOTER_LINKS.map(({ label, href }) => (
                                <li key={href}>
                                    <a
                                        href={href}
                                        className="transition-colors hover:text-white"
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <ul className="flex flex-wrap  items-center justify-center gap-6 text-sm font-medium uppercase tracking-wider text-white/70 sm:gap-8">
                            {FOOTER_LINKS_2.map(({ label, href }) => (
                                <li key={href}>
                                    <a
                                        href={href}
                                        className="transition-colors hover:text-white"
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <p className="text-xs uppercase tracking-wider text-white/50">
                        All rights reserved to NetPilot
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default NetPilotFooter;
