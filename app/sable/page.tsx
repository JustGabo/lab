const rooms = [
    ["01", "North room", "Models, materials, and the first pass at a page."],
    ["02", "Type desk", "One face for the room, one for the label."],
    ["03", "Still life", "Photographs taken after the light has settled."],
    ["04", "Motion bay", "A short move, only when the page asks for it."],
    ["05", "Press", "Captions, credits, and the line under the picture."],
    ["06", "Archive", "Studies kept, filed by the room they belong to."],
];

export default function SablePage() {
    return (
        <main className="flex h-dvh flex-col overflow-hidden bg-[#0c0c0c] text-white">
            <section className="mx-auto grid w-full max-w-[640px] grid-cols-2 gap-3 px-6 pt-16">
                {rooms.map(([index, title, line]) => (
                    <article
                        key={index}
                        className="px-5 py-4"
                    >
                        <div className="flex items-baseline justify-between gap-3">
                            <h2 className="text-[14px] font-medium tracking-[-0.01em]">{title}</h2>
                            <span className="text-[11px] tabular-nums text-white/30">{index}</span>
                        </div>
                        <p className="mt-1.5 text-[13px] leading-snug text-white/45">{line}</p>
                    </article>
                ))}
            </section>

            <footer className="mt-auto flex flex-col items-center px-6 pb-12 text-center">
                <p className="text-[14px]">Filed for the night.</p>
                <p className="mt-1 text-[13px] text-white/40">The archive stays open.</p>
                <span className="mt-8 grid size-8 place-items-center rounded-md bg-white text-[12px] font-semibold text-black">
                    S
                </span>
                <p className="mt-6 text-[11px] leading-relaxed text-white/35">© 2026 Sable</p>
            </footer>
        </main>
    );
}
