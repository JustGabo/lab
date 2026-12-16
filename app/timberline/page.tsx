import { Outfit } from "next/font/google";

const sans = Outfit({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
});

const columns = [
    {
        title: "Routes",
        links: ["Day ridges", "Alpine lines", "Winter crossings", "Hut to hut", "Private guiding"],
    },
    {
        title: "Visit",
        links: ["The lodge", "Conditions", "Journal", "Contact", "Guides"],
    },
    {
        title: "Field",
        links: ["Weather", "Kit list", "Safety", "Maps", "Seasons"],
    },
];

export default function TimberlinePage() {
    return (
        <main className={`${sans.className} relative h-dvh overflow-hidden bg-[#f3f1ec] text-[#1a1a1a]`}>
            <img
                src="/timberline/hills.png"
                alt=""
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_38%]"
            />
            <section className="relative mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-10 px-6 pt-14 sm:px-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.72fr)_minmax(0,0.86fr)_minmax(0,0.9fr)] lg:gap-8 lg:pt-[4.5rem]">
                <div>
                    <div className="flex items-center gap-2.5">
                        <span className="grid size-9 place-items-center rounded-[9px] bg-[#1a1a1a] text-white">
                            <RidgeIcon />
                        </span>
                        <span className="text-[15px] font-semibold tracking-[-0.02em]">Timberline</span>
                    </div>
                    <h1 className="mt-5 text-[15px] font-semibold tracking-[-0.02em]">
                        Walk the high country.
                    </h1>
                    <p className="mt-2 max-w-[280px] text-[13.5px] leading-[1.55] text-[#5c5c5c]">
                        We take small groups along the ridges, from the first hut to the
                        last light. Tell us the mountain and we&apos;ll set the day.
                    </p>
                    <button
                        type="button"
                        className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-[#1a1a1a] px-3.5 py-2 text-[13px] font-medium text-white"
                    >
                        <RidgeIcon />
                        Book a guide
                    </button>
                    <p className="mt-6 text-[12px] text-[#7a7a7a]">
                        © 2026 Timberline. All rights reserved.
                    </p>
                </div>
                {columns.map((column) => (
                    <nav key={column.title} className="pt-1">
                        <p className="text-[14px] font-semibold tracking-[-0.01em]">{column.title}</p>
                        <ul className="mt-3 space-y-2.5">
                            {column.links.map((link) => (
                                <li key={link}>
                                    <a href={`#${link.toLowerCase().replaceAll(" ", "-")}`} className="text-[14px] text-[#6a6a6a] hover:text-[#1a1a1a]">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </section>
            <p
                className={`${sans.className} pointer-events-none absolute bottom-0 left-0 whitespace-nowrap font-medium leading-none tracking-[-0.055em] text-white`}
                style={{ fontSize: "23.3vw", transform: "translateY(26%)" }}
            >
                Timberline
            </p>
        </main>
    );
}

function RidgeIcon() {
    return (
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 17l5.2-8 3.6 4.6 2.4-3.2L21 17" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
