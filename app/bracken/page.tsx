import { Bodoni_Moda, Inter } from "next/font/google";

const serif = Bodoni_Moda({
    subsets: ["latin"],
    weight: ["400", "500"],
});

const sans = Inter({
    subsets: ["latin"],
    weight: ["400", "500"],
});

const links = ["Pieces", "Rooms", "Studio"];

export default function BrackenPage() {
    return (
        <main className={`${sans.className} relative h-dvh overflow-hidden bg-[#c8b49a] text-[#f6f1e7]`}>
            <img
                src="/bracken/room.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[24%] bg-gradient-to-b from-black/30 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black/50 via-black/15 to-transparent" />

            <header className="relative z-10 grid grid-cols-[1fr_auto_1fr] items-center px-8 py-5 text-[12px] tracking-[0.18em] uppercase">
                <p className="justify-self-start font-medium">Bracken</p>
                <nav className="flex items-center gap-10 text-[11px] tracking-[0.22em] text-[#f6f1e7]/90">
                    {links.map((link) => (
                        <span key={link}>{link}</span>
                    ))}
                </nav>
                <div className="flex items-center justify-end gap-5">
                    <button type="button" aria-label="Search">
                        <SearchIcon />
                    </button>
                    <button type="button" aria-label="Account">
                        <AccountIcon />
                    </button>
                </div>
            </header>

            <p className="absolute top-[40%] left-1/2 z-10 w-[280px] -translate-x-1/2 text-center text-[13px] leading-relaxed text-[#f6f1e7]/90">
                Sideboards, tables, and solid wood, made for quiet rooms.
            </p>

            <h1
                className={`${serif.className} pr-3 pointer-events-none absolute bottom-0 left-1/2 z-10 -translate-x-1/2 translate-y-[14%] text-[length:21vw] leading-none font-normal tracking-[-0.03em] whitespace-nowrap text-[#f4efe6] uppercase`}
            >
                Bracken
            </h1>
        </main>
    );
}

function SearchIcon() {
    return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.2" />
            <path d="M10.2 10.2 13 13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    );
}

function AccountIcon() {
    return (
        <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
            <circle cx="8" cy="5.5" r="2.25" stroke="currentColor" strokeWidth="1.2" />
            <path d="M3.2 13.2a4.8 4.8 0 0 1 9.6 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
    );
}
