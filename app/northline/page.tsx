import { Outfit } from "next/font/google";
import Lightfall from "@/components/Lightfall";

const display = Outfit({
    subsets: ["latin"],
    weight: "500",
});

const links = ["Terms", "Privacy", "Notes"];

export default function NorthlinePage() {
    return (
        <main className="relative flex h-dvh flex-col overflow-hidden bg-[#07080c] text-white">
            <div className="pointer-events-none absolute inset-0 z-0">
                <Lightfall
                    colors={["#ffffff"]}
                    backgroundColor="#94a3b8"
                    speed={0.1}
                    streakCount={3}
                    streakWidth={0.2}
                    twinkle={1}
                    backgroundGlow={0}
                    headGlow={0}
                    bloom={0}
                    mouseInteraction
                    holdToWarp
                    intro
                    streakLength={1}
                    density={0.6}
                    glow={0.2}
                    depth={2}
                    zoom={5}
                    mouseStrength={0}
                    mouseRadius={0.3}
                    lens={0.3}
                    fade={0}
                    lightMode={false}
                />
            </div>
            <p
                className={`${display.className} pointer-events-none text-white absolute pr-10 bottom-0 left-1/2 z-0 whitespace-nowrap leading-none tracking-[-0.055em]`}
                style={{
                    fontSize: "27vw",
                    transform: "translate(-50%, 22%)",
                }}
            >
                Northline
            </p>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[-2%] bottom-[-7vh] z-[1] h-[15vh]"
                style={{
                    background:
                        "radial-gradient(ellipse 110% 88% at 50% 100%, rgba(147, 186, 255, 1) 0%, rgba(186, 212, 255, 1) 74%, rgba(224, 236, 255, 0.96) 88%, transparent 97%)",
                    filter: "blur(6px)",
                }}
            />

            <div className="relative z-10 flex flex-1 flex-col gap-10 items-center justify-center px-6 pb-[20vh]">
                <div className="flex flex-col items-center gap-2">
                    <button
                        type="button"
                        className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-[17px] font-medium tracking-[-0.02em] text-[#111]"
                    >
                        Open the line
                        <span aria-hidden="true">›</span>
                    </button>
                    <p className="mt-4 text-[13px] text-white/45">
                        One quiet desk. The work stays where you leave it.
                    </p>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <nav className="flex items-center gap-4 text-[13px] text-white/75">
                        {links.map((item) => (
                            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white">
                                {item}
                            </a>
                        ))}
                        <a href="#field-guide" className="inline-flex items-center gap-1 hover:text-white">
                            Field guide
                            <Arrow />
                        </a>
                        <MoonIcon />
                    </nav>
                    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[12px] text-white/40">
                        <span className="inline-flex items-center gap-1.5 text-white/70">
                            <Mark />
                            Northline
                        </span>
                        <span>A desk for the work you keep</span>
                        <span>© 2026 Northline</span>
                    </div>
                </div>
            </div>
        </main>
    );
}

function Mark() {
    return (
        <span className="grid size-4 place-items-center rounded-[4px] bg-white text-[8px] font-semibold text-black">
            N
        </span>
    );
}

function Arrow() {
    return (
        <svg viewBox="0 0 12 12" className="size-2.5" fill="none" aria-hidden="true">
            <path d="M3 9L9 3M5 3h4v4" stroke="currentColor" strokeWidth="1.3" />
        </svg>
    );
}

function MoonIcon() {
    return (
        <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden="true">
            <path d="M16 3.5A8 8 0 1 0 20.5 14 6.2 6.2 0 0 1 16 3.5Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
    );
}
