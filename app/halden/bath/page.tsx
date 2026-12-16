import Link from "next/link";
import { Cormorant_Garamond, Inter } from "next/font/google";

const serif = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ["400", "500"],
});

const sans = Inter({
    subsets: ["latin"],
    weight: ["400", "500"],
});

const links = ["Stay", "Bath", "Table", "Grounds", "Gather", "Desk"];

export default function HaldenBathPage() {
    return (
        <main className={`${sans.className} relative h-dvh overflow-hidden bg-[#1a120e] text-white`}>
            <img
                src="/halden/bath.jpg"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/30" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(18,8,4,0.5),transparent_58%)]" />

            <header
                className="absolute inset-x-0 top-0 z-20 border-b border-white/15"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(62, 36, 22, 0.34) 0%, rgba(28, 16, 10, 0.22) 100%)",
                    backdropFilter: "blur(14px) saturate(1.3)",
                    WebkitBackdropFilter: "blur(14px) saturate(1.3)",
                }}
            >
                <div className="grid grid-cols-[1fr_auto_1fr] items-center px-8 pt-4 pb-3">
                    <Link href="/halden" className="inline-flex items-center gap-2.5 justify-self-start text-[13px]">
                        <MenuIcon />
                        Menu
                    </Link>
                    <div className="flex flex-col items-center gap-1.5">
                        <span className="grid size-11 place-items-center rounded-full border border-white/55 text-[15px] tracking-[0.04em]">
                            H
                        </span>
                        <span className="text-[9px] uppercase tracking-[0.42em]">Halden</span>
                    </div>
                    <button type="button" className="inline-flex items-center gap-2 justify-self-end text-[13px]">
                        Book
                        <House />
                    </button>
                </div>
                <nav className="flex items-center justify-center gap-10 border-t border-white/15 py-3.5 text-[11px] uppercase tracking-[0.22em]">
                    {links.map((link) => {
                        const current = link === "Bath";
                        return (
                            <span
                                key={link}
                                className={current ? "text-white" : "text-white/55"}
                                aria-current={current ? "page" : undefined}
                            >
                                {link}
                            </span>
                        );
                    })}
                </nav>
            </header>

            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-16 text-center">
                <h1 className={`${serif.className} text-[76px] leading-none font-normal tracking-[-0.03em]`}>
                    The stone bath
                </h1>
                <p className="mt-5 text-[15px] text-white/75">
                    Heat until late. A cold plunge. Robes on the hook.
                </p>
            </div>

            <button
                type="button"
                className="absolute bottom-12 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/30 px-8 py-2.5 text-[14px]"
                style={{
                    background:
                        "linear-gradient(180deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.1) 100%)",
                    backdropFilter: "blur(10px) saturate(1.5)",
                    WebkitBackdropFilter: "blur(10px) saturate(1.5)",
                    boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.28)",
                }}
            >
                Step in
            </button>

            <p className="absolute bottom-8 left-8 z-10 grid size-[76px] place-items-center rounded-full border border-white/30 text-center text-[9px] leading-tight uppercase tracking-[0.14em]">
                After
                <br />
                dusk
            </p>
        </main>
    );
}

function MenuIcon() {
    return (
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
            <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
    );
}

function House() {
    return (
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
            <path d="M2.5 7.2L8 2.8l5.5 4.4V13a.8.8 0 0 1-.8.8H3.3a.8.8 0 0 1-.8-.8V7.2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
    );
}
