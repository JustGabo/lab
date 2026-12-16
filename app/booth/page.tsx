import { Inter } from "next/font/google";

const sans = Inter({
    subsets: ["latin"],
    weight: ["400", "500"],
});

export default function BoothPage() {
    return (
        <main className={`${sans.className} relative h-dvh overflow-hidden bg-[#c4b39a] text-[#1c1c1c]`}>
            <img
                src="/booth/field-cabin.png"
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[28vh] bg-gradient-to-t from-black/45 to-transparent" />

            <div className="relative z-10 flex h-full flex-col items-center px-8 pt-[16vh]">
                <h1 className="text-center text-[40px] font-medium tracking-[-0.03em]">
                    Every hero still needs a booth.
                </h1>
                <p className="mt-3 text-center text-[15px] text-[#1c1c1c]/70">
                    Door shut. Two minutes. Walk out ready.
                </p>
                <button
                    type="button"
                    className="mt-7 inline-flex h-11 items-center gap-3 rounded-full border border-white/80 pl-5 pr-1.5 text-[14px] font-medium text-[#1c1c1c]"
                    style={{
                        background:
                            "linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.14) 100%)",
                        backdropFilter: "blur(16px) saturate(1.6)",
                        WebkitBackdropFilter: "blur(16px) saturate(1.6)",
                        boxShadow:
                            "inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(255, 255, 255, 0.28), 0 8px 24px rgba(60, 30, 10, 0.08)",
                    }}
                >
                    Step in
                    <span className="grid size-8 place-items-center rounded-full bg-[#d0121a] text-white">
                        <Arrow />
                    </span>
                </button>
                <ul className="mt-8 flex items-center gap-x-6 text-[12px] uppercase tracking-[0.14em] text-[#1c1c1c]/55">
                    <li>Private</li>
                    <li className="size-1 rounded-full bg-[#1c1c1c]/30" aria-hidden="true" />
                    <li>Open all night</li>
                    <li className="size-1 rounded-full bg-[#1c1c1c]/30" aria-hidden="true" />
                    <li>Suit on the hook</li>
                </ul>
            </div>

            <footer className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between px-8 pb-6 text-[11px] uppercase tracking-[0.16em] text-white">
                <span>Booth</span>
                <span className="normal-case tracking-[0.04em] text-white/80">© 2026 Booth</span>
            </footer>
        </main>
    );
}

function Arrow() {
    return (
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
