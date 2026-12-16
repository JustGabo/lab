"use client";

import { useState } from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";

const serif = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["400", "500"],
});

const sans = Inter({
    subsets: ["latin"],
    weight: ["400", "500"],
});

const sections = [
    {
        numeral: "I",
        label: "Stay",
        more: "More about stay",
        items: ["18 quiet rooms", "6 long tables", "A bath on each floor", "The late sitting"],
    },
    {
        numeral: "II",
        label: "Bath",
        more: "More about the bath",
        items: ["Stone tubs", "Heat until late", "A cold plunge", "Robes on the hook"],
    },
    {
        numeral: "III",
        label: "Table",
        more: "More about the table",
        items: ["One sitting", "Whatever the garden has", "Wine from the ridge", "No menu card"],
    },
    {
        numeral: "IV",
        label: "Grounds",
        more: "More about the grounds",
        items: ["The meadow", "A path into the trees", "The ridge walk", "Dark by ten"],
    },
    {
        numeral: "V",
        label: "Gather",
        more: "More about gathering",
        items: ["Rooms for a few", "A long table", "No stage", "Write ahead"],
    },
    {
        numeral: "VI",
        label: "Desk",
        more: "More about the desk",
        items: ["Open after dusk", "Keys until morning", "Write the house", "We answer"],
    },
];

export default function HaldenPage() {
    const [active, setActive] = useState(0);
    const section = sections[active];

    return (
        <main className={`${sans.className} relative h-dvh overflow-hidden bg-[#141c24] text-white`}>
            <img
                src="/halden/house.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/45" />

            <div className="relative z-10 flex h-full">
                <section className="relative flex min-w-0 flex-1 flex-col">
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-transparent" />

                    <div className="relative z-10 grid flex-1 grid-cols-2 items-start pt-[18vh] pl-16 pr-12">
                        <nav className={`${serif.className} flex flex-col gap-3.5`}>
                            {sections.map((item, index) => {
                                const selected = index === active;
                                return (
                                    <button
                                        key={item.label}
                                        type="button"
                                        onClick={() => setActive(index)}
                                        className={`flex items-baseline gap-5 text-left text-[42px] leading-none font-normal tracking-[-0.02em] ${
                                            selected ? "text-white" : "text-white/55 hover:text-white/85"
                                        }`}
                                    >
                                        <span className={`${sans.className} w-6 text-[12px] tracking-[0.12em] text-white/50`}>
                                            {item.numeral}
                                        </span>
                                        {item.label}
                                    </button>
                                );
                            })}
                        </nav>

                        <div className="flex flex-col pt-2">
                            <p className="flex items-center gap-3 text-[15px]">
                                {section.more}
                                <span className="grid size-7 place-items-center rounded-full border border-white/55">
                                    <Arrow />
                                </span>
                            </p>
                            <ul className="mt-6 space-y-2 text-[15px] text-white/75">
                                {section.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <aside
                    className="flex h-full w-[34%] max-w-[460px] shrink-0 flex-col items-center border-l border-white/15 px-10 pt-14 pb-10 text-white"
                    style={{
                        background:
                            "linear-gradient(180deg, rgba(16, 22, 26, 0.5) 0%, rgba(10, 14, 16, 0.36) 100%)",
                        backdropFilter: "blur(12px) saturate(1.2)",
                        WebkitBackdropFilter: "blur(12px) saturate(1.2)",
                        boxShadow: "inset 1px 0 0 rgba(255,255,255,0.16)",
                    }}
                >
                    <Mark />

                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                        <p className={`${serif.className} text-[28px] leading-tight`}>Halden</p>
                        <p className={`${serif.className} text-[28px] leading-tight`}>House on the ridge</p>
                        <p className="mt-5 text-[13px] leading-relaxed text-white/70">
                            14 Cedar Walk
                            <br />
                            Moss Harbor
                        </p>
                        <p className="mt-6 text-[13px] text-white/70">The desk is open</p>
                        <p className="mt-1 text-[13px]">desk@halden.house</p>
                        <p className="mt-4 inline-flex items-center gap-2 text-[13px]">
                            Write the desk
                            <Arrow />
                        </p>
                    </div>

                    <ul className="flex items-center gap-5 text-white/80">
                        <li><Mail /></li>
                        <li><MarkSmall /></li>
                        <li><Camera /></li>
                        <li><Play /></li>
                    </ul>
                </aside>
            </div>
        </main>
    );
}

function Mark() {
    return (
        <div className="flex flex-col items-center gap-2.5">
            <span className="grid size-12 place-items-center rounded-full border border-white/45 text-[16px] tracking-[0.04em]">
                H
            </span>
            <span className="text-[10px] uppercase tracking-[0.46em]">Halden</span>
        </div>
    );
}

function Arrow() {
    return (
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

function Mail() {
    return (
        <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" aria-hidden="true">
            <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M3 5.5l7 5.5 7-5.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
    );
}

function MarkSmall() {
    return (
        <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.3" />
            <path d="M10 6.5v7M7.2 8.2h5.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
    );
}

function Camera() {
    return (
        <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" aria-hidden="true">
            <rect x="2.5" y="5.5" width="15" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="10" cy="10.5" r="2.4" stroke="currentColor" strokeWidth="1.3" />
            <path d="M7 5.5l1-1.8h4L13 5.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
    );
}

function Play() {
    return (
        <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" aria-hidden="true">
            <rect x="2.5" y="4.5" width="15" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M8.5 7.5v5l4.2-2.5-4.2-2.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
    );
}
