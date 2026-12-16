import { Archivo_Black } from "next/font/google";

const display = Archivo_Black({
    subsets: ["latin"],
    weight: "400",
});

const yellow = "#f2e400";

const nav = ["Band", "Album", "Symbols", "Dema", "Banditos", "East"];

const tracks = [
    ["Jumpsuit", "Levitate"],
    ["Morph", "Bandito", "Chlorine"],
];

export default function TrenchPage() {
    return (
        <main className="relative flex h-dvh flex-col overflow-hidden bg-[#0c0c0c] text-white">
            <Globe />
            <header className="relative flex items-start justify-between px-5 pt-5 sm:px-7 sm:pt-6">
                <div>
                    <PilotMark />
                    <nav className="mt-3 flex max-w-[250px] flex-wrap gap-1.5">
                        {nav.map((item) => (
                            <button
                                key={item}
                                type="button"
                                className="rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-black"
                                style={{ backgroundColor: yellow }}
                            >
                                {item}
                            </button>
                        ))}
                    </nav>
                </div>
                <p className="border border-white/90 px-2.5 py-1.5 text-center text-[10px] uppercase leading-[1.15] tracking-[0.16em]">
                    East
                    <br />
                    is up
                </p>
            </header>

            <section className="relative z-10 mx-auto flex max-w-[760px] flex-1 flex-col items-center justify-center px-6 pb-[22vh] text-center">
                <h1 className="text-[clamp(34px,4.4vw,46px)] font-normal leading-[1.12] tracking-[-0.03em]">
                    The city ends
                    <br />
                    where the yellow starts.
                </h1>
                <div className="mt-8 flex flex-col items-center gap-2">
                    {tracks.map((row) => (
                        <div key={row.join()} className="flex flex-wrap justify-center gap-2">
                            {row.map((track) => (
                                <a
                                    key={track}
                                    href={`#${track.toLowerCase().replaceAll(" ", "-")}`}
                                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em]"
                                    style={{ borderColor: yellow, color: yellow }}
                                >
                                    {track}
                                    <Arrow />
                                </a>
                            ))}
                        </div>
                    ))}
                </div>
                <div className="mt-7 flex items-center gap-4" style={{ color: yellow }}>
                    <SunIcon />
                    <CrossIcon />
                    <BarsIcon />
                    <BirdIcon />
                </div>
            </section>

            <p
                className={`${display.className} pointer-events-none absolute bottom-0 left-1/2 whitespace-nowrap leading-none`}
                style={{ color: yellow, fontSize: "min(21.45vw, 34vh)", transform: "translate(-50%, 8%)" }}
            >
                TRENCH
            </p>
            <footer className="absolute inset-x-6 bottom-3 z-10 flex items-end justify-between text-[10px] uppercase tracking-[0.08em] text-white/55">
                <span>Twenty One Pilots</span>
                <span>Trench, 2018</span>
            </footer>
        </main>
    );
}

function Globe() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 800 800"
            className="pointer-events-none absolute left-1/2 top-[46%] w-[150vw] max-w-none -translate-x-1/2 -translate-y-1/2"
        >
            <g fill="none" stroke="#171717" strokeWidth="4.5">
                <circle cx="400" cy="400" r="310" />
                <ellipse cx="400" cy="400" rx="310" ry="70" />
                <ellipse cx="400" cy="400" rx="310" ry="150" />
                <ellipse cx="400" cy="400" rx="310" ry="230" />
                <ellipse cx="400" cy="400" rx="70" ry="310" />
                <ellipse cx="400" cy="400" rx="150" ry="310" />
                <ellipse cx="400" cy="400" rx="230" ry="310" />
            </g>
        </svg>
    );
}

function PilotMark() {
    return (
        <svg viewBox="0 0 36 36" className="size-8" aria-hidden="true">
            <path d="M6 5v26" stroke={yellow} strokeWidth="3" />
            <path d="M14 18h8" stroke={yellow} strokeWidth="3" />
            <path d="M24 8l8 20" stroke={yellow} strokeWidth="3" />
        </svg>
    );
}

function Arrow() {
    return (
        <svg viewBox="0 0 12 12" className="size-2.5" fill="none" aria-hidden="true">
            <path d="M2 10L10 2M4 2h6v6" stroke="currentColor" strokeWidth="1.4" />
        </svg>
    );
}

function SunIcon() {
    return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.4" />
            <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1" stroke="currentColor" strokeWidth="1.4" />
        </svg>
    );
}

function CrossIcon() {
    return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
            <path d="M12 4v16M6 12h12" stroke="currentColor" strokeWidth="1.6" />
        </svg>
    );
}

function BarsIcon() {
    return (
        <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.4" />
            <path d="M9.5 7.5v9M14.5 7.5v9" stroke="currentColor" strokeWidth="1.4" />
        </svg>
    );
}

function BirdIcon() {
    return (
        <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
            <path d="M3 14c3-1 5-4 6.2-7.2C10 9 12.2 11 16 12c-2 .2-4 1.2-5.4 3.2C12 14 14.5 13 18 13c-2 2-4.2 3-7 3-1.6 1.6-3.4 2.4-5.4 2.6C4.8 16.8 3.6 15.4 3 14Z" />
        </svg>
    );
}
