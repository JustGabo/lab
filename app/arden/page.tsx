"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Building2, FileText, Handshake, Heart, Lock, Minus, Pencil, Plane, Plus, Sparkles, Wallet } from "lucide-react";
import RubberSegment from "@/components/RubberSegment";

const previewWidth = 300;
const ease = [0.23, 1, 0.32, 1] as const;

const icon = (node: ReactNode) => <span className="grid size-3.5 place-items-center [&_svg]:size-3.5">{node}</span>;

const tabs = [
    { value: "Overview", label: "Overview", icon: icon(<Sparkles strokeWidth={1.75} />) },
    { value: "Requirements", label: "Requirements", icon: icon(<FileText strokeWidth={1.75} />) },
    { value: "Costs", label: "Costs", icon: icon(<Wallet strokeWidth={1.75} />) },
    { value: "Outcomes & Media", label: "Outcomes & Media", icon: icon(<Lock strokeWidth={1.75} />) },
    { value: "Admission", label: "Admission", icon: icon(<Building2 strokeWidth={1.75} />) },
    { value: "Visa", label: "Visa", icon: icon(<Plane strokeWidth={1.75} />) },
];

const highlights = [
    {
        icon: Pencil,
        title: "A quiet ranking",
        line: "Studios write to the cohort before they write to the office.",
        span: "col-span-2",
    },
    {
        icon: Building2,
        title: "Shared benches",
        line: "An agency sits in for a term and leaves the brief on the table.",
        span: "col-span-3",
    },
    {
        icon: Handshake,
        title: "Work on the table",
        line: "A live brief starts in the first month, not the last.",
        span: "col-span-3",
    },
    {
        icon: Heart,
        title: "After the year",
        line: "Most of the cohort is placed before the next one arrives.",
        span: "col-span-2",
    },
];

const years = [
    ["01", "Year 1: Core principles", "Drawing, measure, and one typeface carried all the way to a page."],
    ["02", "Year 2: Systems", "Identity, grids, and a publication that has to hold together."],
    ["03", "Year 3: The room", "A client on the bench, a review in June, a set you can hand over."],
];

const panels: Record<string, { title: string; body: string; rows: [string, string][] }> = {
    Requirements: {
        title: "What to bring",
        body: "The studio reads the work before it reads the form.",
        rows: [
            ["01", "Eight pieces, made by you"],
            ["02", "A letter about a room you can still walk through"],
            ["03", "A year already spent on type, drawing, or code"],
        ],
    },
    Costs: {
        title: "The fee",
        body: "One number for the year. The bench, the press, and the late room are inside it.",
        rows: [
            ["01", "Tuition, 18,400 for the year"],
            ["02", "Materials, paper, and type, included"],
            ["03", "The June review, included"],
        ],
    },
    "Outcomes & Media": {
        title: "Where the work goes",
        body: "Nothing is posted until it can be held. The year ends with a public review and a bound set.",
        rows: [
            ["01", "A public review in June"],
            ["02", "A bound set of the year's work"],
            ["03", "Introductions, written by the critic"],
        ],
    },
    Admission: {
        title: "When to send it",
        body: "Portfolios open in January. The studio answers in March and starts in September.",
        rows: [
            ["01", "Portfolios open in January"],
            ["02", "Decisions go out in March"],
            ["03", "The bench starts in September"],
        ],
    },
    Visa: {
        title: "Coming from elsewhere",
        body: "The office writes the letter for the year you are enrolled and answers within a week.",
        rows: [
            ["01", "A letter for the enrolled year"],
            ["02", "Notes on housing near the studio"],
            ["03", "A reply within a week"],
        ],
    },
};

const previews: Record<string, { rows: [string, string][] }> = {
    Overview: {
        rows: [
            ["A quiet ranking", "Studios write first"],
            ["Shared benches", "A term with an agency"],
            ["Work on the table", "A brief in month one"],
            ["After the year", "Placed before the next"],
        ],
    },
    Requirements: {
        rows: [
            ["Eight pieces", "Made by you"],
            ["A letter", "A room you remember"],
            ["A year already", "Type, drawing, or code"],
        ],
    },
    Costs: {
        rows: [
            ["Tuition", "18,400 for the year"],
            ["Materials", "Paper and type, included"],
            ["June review", "Included"],
        ],
    },
    "Outcomes & Media": {
        rows: [
            ["Public review", "June"],
            ["A bound set", "The year's work"],
            ["Introductions", "Written by the critic"],
        ],
    },
    Admission: {
        rows: [
            ["Portfolios", "Open in January"],
            ["Decisions", "Out in March"],
            ["The bench", "Starts in September"],
        ],
    },
    Visa: {
        rows: [
            ["The letter", "For the enrolled year"],
            ["Housing", "Notes near the studio"],
            ["A reply", "Within a week"],
        ],
    },
};

export default function ArdenPage() {
    const barRef = useRef<HTMLDivElement>(null);
    const [tab, setTab] = useState("Overview");
    const [hover, setHover] = useState<string | null>(null);
    const [anchor, setAnchor] = useState(0);

    const onOver = (event: ReactPointerEvent) => {
        const radio = (event.target as HTMLElement).closest<HTMLElement>("[role=radio]");
        if (!radio || !barRef.current) return;
        const value = radio.textContent?.replace(/\s+/g, " ").trim() ?? "";
        if (!previews[value]) return;
        const bar = barRef.current.getBoundingClientRect();
        const rect = radio.getBoundingClientRect();
        const center = rect.left - bar.left + rect.width / 2;
        setAnchor(Math.min(Math.max(center - previewWidth / 2, 0), Math.max(bar.width - previewWidth, 0)));
        setHover(value);
    };

    return (
        <main className="h-dvh overflow-y-auto bg-[#0c0c0c] text-[#fafafa]">
            <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-8 px-6 py-8">
                <div ref={barRef} className="relative self-start" onPointerOver={onOver} onPointerLeave={() => setHover(null)}>
                    <RubberSegment
                        items={tabs}
                        value={tab}
                        onChange={(value) => setTab(value)}
                        trackColor="transparent"
                        thumbColor="#fafafa"
                        textColor="#fafafa"
                        activeTextColor="#18181b"
                        size="md"
                        radius={999}
                        inset={3}
                        equalSlots={false}
                        stretch={15}
                        squash={3}
                        speed={1}
                        glide={50}
                        draggable
                        aria-label="Program sections"
                    />
                    <AnimatePresence>
                        {hover ? (
                            <motion.div
                                key="preview"
                                className="pointer-events-none absolute top-full z-20 mt-2.5"
                                style={{ width: previewWidth }}
                                initial={{ opacity: 0, y: 8, x: anchor }}
                                animate={{ opacity: 1, y: 0, x: anchor }}
                                exit={{ opacity: 0, y: 6 }}
                                transition={{
                                    x: { type: "spring", duration: 0.45, bounce: 0 },
                                    opacity: { duration: 0.22, ease },
                                    y: { duration: 0.28, ease },
                                }}
                            >
                                <div
                                    className="overflow-hidden rounded-2xl border border-white/10 p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
                                    style={{
                                        background: "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(22,22,24,0.92) 28%)",
                                        backdropFilter: "blur(16px) saturate(1.3)",
                                    }}
                                >
                                    <AnimatePresence mode="popLayout" initial={false}>
                                        <motion.div
                                            key={hover}
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -6 }}
                                            transition={{ duration: 0.22, ease }}
                                        >
                                            {previews[hover].rows.map(([label, meta]) => (
                                                <div key={label} className="flex items-center justify-between gap-4 rounded-lg px-2.5 py-1.5">
                                                    <span className="text-[13px]">{label}</span>
                                                    <span className="shrink-0 text-[12px] text-white/40">{meta}</span>
                                                </div>
                                            ))}
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        ) : null}
                    </AnimatePresence>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                        key={tab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease }}
                    >
                        {tab === "Overview" ? <Overview /> : <Panel {...panels[tab]} />}
                    </motion.div>
                </AnimatePresence>
            </div>
        </main>
    );
}

function Overview() {
    const [open, setOpen] = useState(false);
    const [year, setYear] = useState<string | null>(null);

    return (
        <div className="flex flex-col gap-8 pb-10">
            <section>
                <h1 className="text-[15px] font-medium">Program Overview</h1>
                <p className="mt-2 max-w-[68ch] text-[14px] leading-relaxed text-white/55">
                    Arden is a three-year studio for type, identity, and the pages they live on. The first year is drawing and measure. The second is systems. The third is a room with a client in it.
                    {open ? " Twelve people share one bench, one press, and a critic who comes in on Thursdays." : null}{" "}
                    <button type="button" className="font-medium text-white" onClick={() => setOpen((value) => !value)}>
                        {open ? "Show less" : "Read more..."}
                    </button>
                </p>
            </section>

            <section>
                <h2 className="text-[15px] font-medium">Program Highlights</h2>
                <div className="mt-4 grid grid-cols-5 gap-4">
                    {highlights.map((item) => (
                        <article
                            key={item.title}
                            className={`${item.span} min-h-[196px] rounded-[28px] border border-white/12 p-6`}
                            style={{
                                background:
                                    "linear-gradient(180deg, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.03) 100%)",
                                backdropFilter: "blur(18px) saturate(1.4)",
                                WebkitBackdropFilter: "blur(18px) saturate(1.4)",
                                boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.16)",
                            }}
                        >
                            <span className="grid size-10 place-items-center rounded-full bg-white text-[#18181b]">
                                <item.icon className="size-4" strokeWidth={1.75} />
                            </span>
                            <h3 className="mt-8 max-w-[22ch] text-[18px] font-semibold tracking-[-0.02em]">{item.title}</h3>
                            <p className="mt-2 max-w-[28ch] text-[14px] leading-relaxed text-white/50">{item.line}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section>
                <h2 className="text-[15px] font-medium">Curriculum</h2>
                <ul className="mt-2">
                    {years.map(([index, title, detail]) => {
                        const expanded = year === index;
                        return (
                            <li key={index} className="border-b border-white/8">
                                <button
                                    type="button"
                                    className="flex w-full items-center gap-6 py-4 text-left"
                                    onClick={() => setYear(expanded ? null : index)}
                                    aria-expanded={expanded}
                                >
                                    <span className="w-8 text-[13px] text-white/40">{index}</span>
                                    <span className="flex-1 text-[15px]">{title}</span>
                                    {expanded ? <Minus className="size-4 text-white/50" /> : <Plus className="size-4 text-white/50" />}
                                </button>
                                {expanded ? <p className="pb-4 pl-14 text-[14px] text-white/50">{detail}</p> : null}
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}

function Panel({ title, body, rows }: { title: string; body: string; rows: [string, string][] }) {
    return (
        <section className="pb-10">
            <h1 className="text-[15px] font-medium">{title}</h1>
            <p className="mt-2 max-w-[68ch] text-[14px] leading-relaxed text-white/55">{body}</p>
            <ul className="mt-6">
                {rows.map(([index, line]) => (
                    <li key={index} className="flex items-center gap-6 border-b border-white/8 py-4">
                        <span className="w-8 text-[13px] text-white/40">{index}</span>
                        <span className="text-[15px]">{line}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
