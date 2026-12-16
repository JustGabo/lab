"use client";

import { useEffect, useId, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import {
    Brain,
    CircleDollarSign,
    CodeXml,
    Cpu,
    Database,
    Folder,
    Globe,
    ImageIcon,
    LayoutGrid,
    List,
    Pencil,
    Smile,
    Wrench,
} from "lucide-react";
import OptionWheel from "@/components/OptionWheel";
import { FanSpeedKnob, type FanSpeed } from "@/app/relay/components/FanSpeedKnob";
import { RelayKnobThumb } from "@/app/relay/components/RelayKnobThumb";
import { cn } from "@/lib/utils";

/** Relay deck grid: tune row fractions or set per-panel height via `Panel` `className`. */
const relayPanelGridClass =
    "grid min-h-0 flex-1 grid-cols-3 items-stretch gap-1.5 [grid-template-rows:minmax(0,1.12fr)_minmax(0,0.88fr)]";

const models = ["Field", "Loom", "North", "Ultra", "Keel"];
const tools = [
    { name: "Web search", icon: Globe },
    { name: "Code execution", icon: CodeXml },
    { name: "File access", icon: Folder },
    { name: "Image generation", icon: ImageIcon },
];
const cuts = ["Oldest", "Summarize", "Drop"];
const outputFormal = ["JSON", "Text", "Markdown", "Reset"];
const lamps = ["A1", "B2", "C3", "E4"];
const responseLengths = ["SHORT", "MED", "DET."] as const;
const toneOptions = ["Casual", "Formal", "Playful", "Technical"];
const formatOptions = [
    { id: "list", icon: List, label: "List" },
    { id: "grid", icon: LayoutGrid, label: "Grid" },
    { id: "emoji", icon: Smile, label: "Emoji" },
] as const;
type ResponseLength = (typeof responseLengths)[number];
type FormatId = (typeof formatOptions)[number]["id"];

const relayRecessedField =
    "h-8 w-full rounded-md bg-gradient-to-b border-2 border-[#131313] from-[#2a2a2a] to-[#191919] px-1.5 text-[12px] text-white/85 shadow-[inset_0_0.9px_0.5px_rgba(255,255,255,0.1),inset_0_-0.7px_0px_rgba(255,255,255,0.1)] outline-none";

const relaySegmentLabel =
    "relative flex h-8 flex-1 cursor-pointer items-center justify-center rounded-md border-t border-[#4e4d4d] bg-gradient-to-b from-[#333] to-[#242323] shadow-[0_8px_5px_rgba(0,0,0,0.35)] has-[:checked]:border-transparent has-[:checked]:bg-[#1d1d1d] has-[:checked]:shadow-none";

const relaySegmentText =
    "text-[10px] font-extrabold tracking-wide text-[#8d8d8d] uppercase peer-checked:text-[#7dffc2] peer-checked:[text-shadow:0_0_10px_#7dffc2]";

const permissionLevels = [
    { id: "sug", key: "SUG", drum: "SUGGEST" },
    { id: "apr", key: "APR", drum: "SUPERVISED" },
    { id: "act", key: "ACT", drum: "AUTONOMOUS" },
] as const;

type PermissionId = (typeof permissionLevels)[number]["id"];

const maxCycleHints: Record<FanSpeed, string> = {
    off: "SINGLE PASS",
    "1": "1 ITERATION",
    "2": "2 ITERATIONS",
    "3": "3 ITERATIONS",
    "4": "4 ITERATIONS",
    "5": "5 ITERATIONS MAX",
};

export default function RelayPage() {
    const [model, setModel] = useState(3);
    const [heat, setHeat] = useState(0.7);
    const [tokens, setTokens] = useState(2);
    const [reserve, setReserve] = useState(2);
    const [budget, setBudget] = useState(50);
    const [rate, setRate] = useState(60);
    const [cut, setCut] = useState("Oldest");
    const [outputFormat, setOutputFormat] = useState(outputFormal[0]);
    const [mode, setMode] = useState("Short-term");
    const [stream, setStream] = useState(true);
    const [enabled, setEnabled] = useState<Record<string, boolean>>({
        "Web search": true,
        "Code execution": true,
        "File access": false,
        "Image generation": true,
    });
    const [lit, setLit] = useState<Record<string, boolean>>({
        A1: true,
        B2: false,
        C3: true,
        E4: true,
    });
    const [permission, setPermission] = useState<PermissionId>("apr");
    const [maxCycles, setMaxCycles] = useState<FanSpeed>("off");
    const [systemPrompt] = useState(
        "You are a helpful, honest and concise AI assistant. Prioritize clarity, stay grounded in facts, and ask when requirements are ambiguous.",
    );
    const [agentName, setAgentName] = useState("Nova");
    const [tone, setTone] = useState("Casual");
    const [responseLength, setResponseLength] = useState<ResponseLength>("MED");
    const [formatting, setFormatting] = useState<FormatId>("list");
    const [wheelReady, setWheelReady] = useState(false);

    useEffect(() => {
        setWheelReady(true);
    }, []);

    return (
        <main className="h-dvh overflow-hidden bg-[#070708] text-white">
            <div className="mx-auto flex h-full min-h-0 w-full max-w-[1400px] flex-col gap-1.5 px-6 py-3">
                <header className="flex shrink-0 items-center gap-4 rounded-2xl border border-white/10 bg-[#141416] px-4 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    <span className="grid size-8 place-items-center rounded-lg bg-[#101012] text-[#9dffc8] shadow-[inset_0_0_0_1px_rgba(157,255,200,0.35)]">
                        <Spark />
                    </span>
                    <p className="text-[13px] font-semibold tracking-[0.18em]">RELAY DECK</p>
                    <span className="h-4 w-px bg-white/15" />
                    <span className="flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#7dffb2]">
                        <span className="size-1.5 rounded-full bg-[#7dffb2] shadow-[0_0_8px_#7dffb2]" />
                        LIVE
                    </span>
                    <span className="ml-auto rounded-md border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] tracking-[0.12em] text-white/55">
                        v1.0.0
                    </span>
                    <Wave />
                </header>

                <div className={relayPanelGridClass}>
                    <Panel title="MODEL" icon={<Cpu className="size-3.5" />} compact className="col-start-1 row-start-1 min-h-0">
                        <div className="flex flex-1 flex-col justify-between gap-2">
                            <div className="flex items-center  gap-2">
                                <div className="relative  h-[80px] min-w-0 flex-1 overflow-hidden rounded-xl bg-[#000000] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                                    <div className="pointer-events-none absolute inset-0 bg-[repeating-conic-gradient(from_0deg,transparent_0deg_14deg,rgba(255,255,255,0.045)_14deg_15deg)]" />
                                    <p className="absolute top-2 left-2.5 z-20 flex items-center gap-1.5 text-[10px] font-semibold text-[#30ff41]">
                                        <span className="size-1.5 rounded-full bg-[#30ff41] shadow-[0_0_8px_#ff3b30]" />
                                        {String(model + 1).padStart(2, "0")}
                                    </p>
                                    {wheelReady ? (
                                        <OptionWheel
                                            items={models}
                                            defaultSelected={model}
                                            textColor="#5c5c5c"
                                            activeColor="#ffffff"
                                            side="left"
                                            fontSize={1.2}
                                            spacing={1.05}
                                            curve={0.55}
                                            tilt={7}
                                            blur={1.7}
                                            fade={0.65}
                                            inset={14}
                                            onChange={(index) => setModel(index)}
                                        />
                                    ) : (
                                        <div className="h-full w-full" aria-hidden />
                                    )}
                                </div>
                            </div>
                            <div className="grid grid-cols-4 gap-1.5 border-t border-white/8 pt-2">
                                <LabeledKnob compact label="TEMPERATURE" value={heat} min={0} max={1} step={0.01} display={heat.toFixed(1)} accent="#3dffb0" onChange={setHeat} />
                                <LabeledKnob compact label="MAX TOKENS" value={heat} min={0} max={1} step={0.01} display={heat.toFixed(1)} accent="#3dffb0" onChange={setHeat} />

                                <LabeledKnob compact label="TOP P" value={heat} min={0} max={1} step={0.01} display={heat.toFixed(1)} accent="#3dffb0" onChange={setHeat} />
                                <LabeledKnob compact label="TOP K" value={tokens} min={0.5} max={8} step={0.05} display={`${tokens.toFixed(0)}K`} accent="#d7d7d7" onChange={setTokens} />
                            </div>

                            <div className="flex flex-col gap-1 border-t border-white/8 pt-2">
                                <p className="text-[10px] tracking-[0.16em] text-white/45">OUTPUT FORMAT</p>
                                <div className="flex gap-1 rounded-[10px] p-1">
                                    {outputFormal.map((item) => (
                                        <div
                                            key={item}
                                            className="w-full rounded-md border-2 border-[#171717] has-[:checked]:border-transparent"
                                        >
                                            <label className="relative flex h-8 min-w-0 flex-1 flex-col cursor-pointer items-center justify-center rounded-md border-t border-[#4e4d4d] bg-gradient-to-b from-[#393939] to-[#242323] p-2 shadow-[0_8px_5px_rgba(0,0,0,0.25)] transition-shadow duration-100 has-[:checked]:translate-y-px has-[:checked]:border-b has-[:checked]:border-b-neutral-700 has-[:checked]:border-t-black has-[:checked]:bg-[#1d1d1d] has-[:checked]:shadow-[0px_0px_0px_rgba(0,0,0,0.5),inset_0_0.5px_1.3px_1.2px_rgba(0,0,0,0.8)]">
                                                <input
                                                    type="radio"
                                                    name="relay-output-format"
                                                    checked={outputFormat === item}
                                                    onChange={() => setOutputFormat(item)}
                                                    className="peer sr-only"
                                                />
                                                <span className="text-[10px] font-extrabold tracking-wide text-[#8d8d8d] uppercase peer-checked:text-[#cae2fd] peer-checked:[text-shadow:0_0_10px_#cae2fd]">
                                                    {item}
                                                </span>
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </Panel>

                    <Panel title="CONTEXT & MEMORY" icon={<Database className="size-3.5" />} compact className="col-start-2 row-start-1 min-h-0">
                        <div className="flex flex-col gap-3 justify-betwee">
                            <div className="rounded-lg border h-[75px]  flex flex-col justify-center border-[#1f6b52] bg-[#07140f] px-2.5 py-1.5 shadow-[inset_0_0_14px_rgba(61,255,176,0.12)]">
                                <p className="font-mono text-xl leading-none tracking-tight text-[#7dffc2]">128K / 128K</p>
                                <div className="mt-1 flex items-end justify-between gap-2">
                                    <span className="text-[10px] tracking-[0.16em] text-[#7dffc2]/70">WINDOW</span>
                                    <span className="flex gap-0.5">
                                        {Array.from({ length: 14 }, (_, index) => (
                                            <span key={index} className="h-2.5 w-1.5 rounded-[1px] bg-[#3dffb0] shadow-[0_0_6px_#3dffb0]" />
                                        ))}
                                    </span>
                                </div>
                            </div>
                            {/* <div className="flex items-end gap-2">
                                <LabeledKnob compact label="RESERVE" value={reserve} min={0.5} max={8} step={0.05} display={`${reserve.toFixed(0)}K`} accent="#d7d7d7" onChange={setReserve} />
                                <div className="min-w-0 flex-1">
                                    <p className="text-[10px] tracking-[0.16em] text-white/45">TRUNCATION</p>
                                    <div className="mt-1 flex gap-0.5 rounded-[10px] bg-black p-0.5">
                                        {cuts.map((item) => (
                                            <label key={item} className="relative flex h-8 flex-1 cursor-pointer items-center justify-center rounded-md border-t border-[#4e4d4d] bg-gradient-to-b from-[#333] to-[#242323] shadow-[0_8px_5px_rgba(0,0,0,0.35)] has-[:checked]:border-transparent has-[:checked]:bg-[#1d1d1d] has-[:checked]:shadow-none">
                                                <input
                                                    type="radio"
                                                    name="relay-truncation"
                                                    checked={cut === item}
                                                    onChange={() => setCut(item)}
                                                    className="peer sr-only"
                                                />
                                                <span className="text-[10px] font-extrabold tracking-wide text-[#8d8d8d] uppercase peer-checked:text-[#cae2fd] peer-checked:[text-shadow:0_0_10px_#cae2fd]">
                                                    {item}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div> */}
                            <label className="mt-auto block pt-2">
                                <span className="text-[10px] tracking-[0.16em] text-white/45">MODE</span>
                                <select
                                    value={mode}
                                    onChange={(event) => setMode(event.target.value)}
                                    className={`mt-1 ${relayRecessedField}`}
                                >
                                    <option>Short-term</option>
                                    <option>Session</option>
                                    <option>Archive</option>
                                </select>
                            </label>
                            <div className="flex justify-between px-1">
                                {lamps.map((lamp) => (
                                    <button key={lamp} type="button" onClick={() => setLit((current) => ({ ...current, [lamp]: !current[lamp] }))} className="flex flex-col items-center gap-1">
                                        <div className="relative flex size-9 items-center justify-center rounded-full border border-black bg-gradient-to-b from-[#545454] to-[#1d1d1d] p-[3px]">
                                            <div className="absolute z-50 w-[87%] border border-[#454444] aspect-square bg-gradient-to- from-[#474747] to-[#1d1d1d] rounded-full shadow-[_0_0.5px_0px_rgba(255,255,255,0.3),_0_-0.4px_0px_rgba(255,255,255,0.3)]" />
                                            <span
                                                className={`w-full z-10 h-full rounded-full border-[3px] border-black  ${lit[lamp] ? "bg-[radial-gradient(circle_at_32%_30%,#fff6_0%,transparent_42%),radial-gradient(circle_at_50%_50%,#ffb74d_0%,#8a4e00_65%,#1a0f00_95%)] shadow-[inset_0_0.5px_2.5px_1.5px_rgba(0,0,0,0.4)]" : "bg-gradient-to-b from-[#242424] to-[#3d3d3d] shadow-[inset_0_0.8px_1px_rgba(255,255,255,0.3)]"}`}
                                            />
                                        </div>
                                        <span className="text-[10px] tracking-[0.12em] text-white/45">{lamp}</span>
                                    </button>
                                ))}
                            </div>

                        </div>
                    </Panel>

                    <Panel
                        title="INSTRUCTIONS & PERSONALITY"
                        icon={<Pencil className="size-3.5" />}
                        compact
                        className="col-start-3 row-start-1 min-h-0"
                    >
                        <div className="flex min-h-0 flex-1 flex-col gap-2">
                            <div className="min-h-0 shrink-0">
                                <p className="text-[10px] tracking-[0.16em] text-white/45">SYSTEM PROMPT</p>
                                <div className="relative mt-1 rounded-lg border border-[#1f6b52]/40 bg-[#07140f] px-2.5 py-2 pr-9 shadow-[inset_0_0_14px_rgba(61,255,176,0.1)]">
                                    <p className="line-clamp-3 font-mono text-[11px] leading-relaxed text-[#7dffc2]/90">{systemPrompt}</p>
                                    <button
                                        type="button"
                                        aria-label="Edit system prompt"
                                        className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-md border border-white/10 bg-[#101113]/90 text-white/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:text-white/80"
                                    >
                                        <Pencil className="size-3" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-end gap-2">
                                <label className="min-w-0">
                                    <span className="text-[10px] tracking-[0.16em] text-white/45">AGENT NAME</span>
                                    <input
                                        value={agentName}
                                        onChange={(event) => setAgentName(event.target.value)}
                                        className={`mt-1 h-8 w-full rounded-md bg-neutral-900 bg-gradient-to- from-[#2a2a2a] to-[#171717] px-2.5 text-[12px] text-white/85 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)] outline-none border-b border-[#313131]`}
                                    />
                                </label>
                                <span className="mb-2 h-10 w-px shrink-0 bg-white/12" aria-hidden />
                                <label className="min-w-0">
                                    <span className="text-[10px] tracking-[0.16em] text-white/45">TONE</span>
                                    <select
                                        value={tone}
                                        onChange={(event) => setTone(event.target.value)}
                                        className={`mt-1 ${relayRecessedField}`}
                                    >
                                        {toneOptions.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            <div className="mt-auto grid min-h-0 grid-cols-[1fr_auto_1fr] items-end gap-2">
                                <div className="min-w-0">
                                    <p className="text-[10px] tracking-[0.16em] text-white/45">LENGTH</p>
                                    <div className="mt-1 flex gap-0.5 rounded-[10px] bg-black p-0.5">
                                        {responseLengths.map((item) => (
                                            <label key={item} className={relaySegmentLabel}>
                                                <input
                                                    type="radio"
                                                    name="response-length"
                                                    checked={responseLength === item}
                                                    onChange={() => setResponseLength(item)}
                                                    className="peer sr-only"
                                                />
                                                <span className={relaySegmentText}>{item}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <span className="mb-2 h-10 w-px shrink-0 bg-white/12" aria-hidden />
                                <div className="min-w-0">
                                    <p className="text-[10px] tracking-[0.16em] text-white/45">FORMATTING</p>
                                    <div className="mt-1 flex gap-1">
                                        {formatOptions.map(({ id, icon: Icon, label }) => {
                                            const active = formatting === id;
                                            return (
                                                <button
                                                    key={id}
                                                    type="button"
                                                    aria-label={label}
                                                    aria-pressed={active}
                                                    onClick={() => setFormatting(id)}
                                                    className={`grid size-8 flex-1 place-items-center rounded-md border transition-all duration-150 ${active
                                                            ? "border-[#3dffb0]/55 bg-[#0d1a15] text-[#7dffc2] shadow-[0_0_10px_rgba(61,255,176,0.35),inset_0_1px_0_rgba(255,255,255,0.06)]"
                                                            : "border-t border-[#4e4d4d] border-black bg-gradient-to-b from-[#333] to-[#242323] text-white/40 shadow-[0_8px_5px_rgba(0,0,0,0.35)]"
                                                        }`}
                                                >
                                                    <Icon className="size-3.5" />
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Panel>

                    {/* Fila 2 col 1 — antes Tools */}
                    <Panel title="Autonomy & Workflow" icon={<Brain className="size-3.5" />} compact className="col-start-1 row-start-2 min-h-0">
                        <div className="flex flex-1 flex-col">
                            <p className="mb-1 shrink-0 text-[10px] tracking-[0.16em] text-white/45">OPERATING PERMISSION</p>
                            <div className="grid flex-1 grid-cols-2 items-center gap-2">
                                <AutonomyMech compact value={permission} onChange={setPermission} />
                                <FanSpeedKnob diameter={140} />
                            </div>
                        </div>
                    </Panel>

                    {/* Fila 2 col 2 — antes Safety */}
                    <Panel title="TOOLS" icon={<Wrench className="size-3.5" />} compact className="col-start-2 row-start-2 min-h-0">
                        <ul className="flex min-h-0 flex-1 flex-col justify-start gap-2">
                            {tools.map(({ name, icon: Icon }) => (
                                <li key={name} className="flex items-center justify-between gap-3 text-[13px]">
                                    <span className="flex items-center gap-2.5 text-white/80">
                                        <Icon className="size-3.5 text-white/45" />
                                        {name}
                                    </span>
                                    <Toggle
                                        checked={enabled[name]}
                                        onChange={(value) => setEnabled((current) => ({ ...current, [name]: value }))}
                                        label={name}
                                    />
                                </li>
                            ))}
                        </ul>
                    </Panel>

                    <Panel
                        title="COSTS & LIMITS"
                        icon={<CircleDollarSign className="size-3.5" />}
                        compact
                        className="col-start-3 row-start-2 min-h-0"
                    >
                        <div className="flex min-h-0 flex-1 items-start justify-between gap-2">
                            <LabeledKnob compact label="DAILY BUDGET" value={budget} min={10} max={200} step={1} display={`$${Math.round(budget)}`} accent="#d7d7d7" onChange={setBudget} />
                            <LabeledKnob compact label="RATE LIMIT" value={rate} min={10} max={120} step={1} display={`${Math.round(rate)} / min`} accent="#d7d7d7" onChange={setRate} />
                            <div className="flex flex-col items-end gap-2">
                                <span className="text-[10px] tracking-[0.14em] text-white/45">STREAMING</span>
                                <Toggle checked={stream} onChange={setStream} label="Streaming" />
                                <span className="mt-1 flex items-end gap-0.5">
                                    {Array.from({ length: 7 }, (_, index) => (
                                        <span
                                            key={index}
                                            className={`w-1.5 rounded-[1px] ${stream ? "bg-[#3dffb0] shadow-[0_0_6px_#3dffb0]" : "bg-white/15"}`}
                                            style={{ height: 6 + index * 3 }}
                                        />
                                    ))}
                                </span>
                            </div>
                        </div>
                    </Panel>
                </div>
            </div>
        </main>
    );
}

const drumGlow: Record<PermissionId, string> = {
    sug: "text-[#ffb84d] [text-shadow:0_0_14px_rgba(255,184,77,0.65),0_0_28px_rgba(255,150,40,0.35)]",
    apr: "text-[#62f0a8] [text-shadow:0_0_14px_rgba(98,240,168,0.6),0_0_28px_rgba(60,210,130,0.32)]",
    act: "text-[#ff5a5a] [text-shadow:0_0_16px_rgba(255,90,90,0.75),0_0_36px_rgba(255,45,45,0.45)]",
};

const wellBloom: Record<PermissionId, string> = {
    sug: "bg-[radial-gradient(ellipse_85%_70%_at_50%_50%,rgba(255,170,60,0.14),transparent_70%)]",
    apr: "bg-[radial-gradient(ellipse_85%_70%_at_50%_50%,rgba(70,230,150,0.12),transparent_70%)]",
    act: "bg-[radial-gradient(ellipse_85%_70%_at_50%_50%,rgba(255,50,50,0.2),transparent_70%)]",
};

const keyGlow: Record<PermissionId, string> = {
    sug: "text-[#ffb84d] [text-shadow:0_0_8px_rgba(255,184,77,0.75),0_0_16px_rgba(255,150,40,0.35)]",
    apr: "text-[#62f0a8] [text-shadow:0_0_8px_rgba(98,240,168,0.7),0_0_16px_rgba(60,210,130,0.32)]",
    act: "text-[#ff7a7a] [text-shadow:0_0_8px_rgba(255,100,100,0.8),0_0_18px_rgba(255,80,80,0.45)]",
};

const permissionRadioIdleSurface = "border-t border-[#4e4d4d] bg-[#999 bg-gradient-to-b from-[#393939] to-[#242323] ";

const permissionRadioInput = "flex items-center gap-0.5 rounded-[10px] ";

const permissionRadioLabel =
    `relative flex h-9 min-w-0 flex-1 cursor-pointer flex-col items-center justify-center p-2 transition-shadow  duration-100 shadow-[0_5px_3px_1px_rgba(0,0,0,0.6)] before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:z-[-1] before:h-full before:w-[103%] before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-[10px] before:bg-gradient-to-b before:from-transparent before:via-transparent before:to-transparent before:transition-all before:duration-100 before:content-[''] has-[:checked]:border-t-black has-[:checked]:border-b has-[:checked]:border-b-neutral-700 has-[:checked]:bg-[#1d1d1d] has-[:checked]:translate-y-[0.5px]  ${permissionRadioIdleSurface} has-[:checked]:shadow-[0px_0px_0px_rgba(0,0,0,0.5),inset_0_0.5px_1.3px_1.2px_rgba(0,0,0,0.8)]`;

const permissionRadioBeforeChecked: Record<PermissionId, string> = {
    sug: "has-[:checked]:before:via-[#ffb84d63",
    apr: "has-[:checked]:before:via-[#62f0a863",
    act: "has-[:checked]:before:via-[#ff313163",
};

const permissionRadioText =
    "relative z-[1] text-[11px] font-extrabold uppercase leading-none tracking-wide text-neutral-400 transition-all duration-100 [text-shadow:-1px_-1px_1px_rgba(224,224,224,0.1),0_2px_3px_rgba(0,0,0,0.3)]";

function AutonomyMech({
    value,
    onChange,
    compact,
}: {
    value: PermissionId;
    onChange: (value: PermissionId) => void;
    compact?: boolean;
}) {
    const index = Math.max(0, permissionLevels.findIndex((level) => level.id === value));
    const rotate = index * -90;
    const drumDepth = compact ? 26 : 34;
    const drumHeight = compact ? 52 : 70;

    const lens =
        index === 0
            ? "bg-[radial-gradient(circle_at_32%_30%,#fff6_0%,transparent_42%),radial-gradient(circle_at_50%_50%,#ffb74d_0%,#8a4e00_65%,#1a0f00_95%)] shadow-[inset_0_0.5px_3px_2px_rgba(0,0,0,0.65),0_0_10px_rgba(255,167,38,0.35)]"
            : index === 1
                ? "bg-[radial-gradient(circle_at_32%_30%,#fff6_0%,transparent_42%),radial-gradient(circle_at_50%_50%,#69f0ae_0%,#0d7a44_65%,#03160d_95%)] shadow-[inset_0_0.5px_3px_2px_rgba(0,0,0,0.65),0_0_10px_rgba(105,240,174,0.38)]"
                : "bg-[radial-gradient(circle_at_32%_30%,#fff8_0%,transparent_42%),radial-gradient(circle_at_50%_50%,#ff5c5c_0%,#b81818_58%,#1a0505_96%)] shadow-[inset_0_0.5px_3px_2px_rgba(0,0,0,0.65),0_0_14px_rgba(255,70,70,0.55)]";

    return (
        <div
            role="group"
            aria-label="Agent operating permission"
            className={`relative h-[200px] flex flex-col justify-between w-full select-none shadow-[0_17px_5px_1px_rgba(0,0,0,0.2)] ${permissionRadioIdleSurface} ${compact ? "max-w-none rounded-[14px] p-3" : "max-w-[280px] rounded-[18px]  p-3"}`}
        >
            <span className="pointer-events-none absolute inset-[6px] rounded-[14px] border border-[#1d1d1d] shadow-[0_0.5px_0px_rgba(255,255,255,0.2),inset_0_0.5px_0px_rgba(255,255,255,0.3)]" />

            <div className="relative ] flex items-center justify-between px-1  pt-0.5 ">
                <div className="flex gap-1">
                    {Array.from({ length: 4 }).map((_, vent) => (
                        <span
                            key={vent}
                            className="h-3.5 w-[5px] rounded-sm bg-gradient-to-r from-[#191919] to-[#282828] shadow-[inset_1px_1px_2px_rgba(0,0,0,0.9),0_0.65px_0_rgba(255,255,255,0.2)]"
                        />
                    ))}
                </div>
                <div className="grid size-[22px] place-items-center rounded-full bg-[#2b2b2b] bg-[conic-gradient(from_135deg,#5c636b,#2a2e34,#4a5058,#1a1c20,#5c636b) p-0.5 shadow-[inset_0_1px_1px_rgba(0,0,0,0.5),0_0.6px_0px_rgba(255,255,255,0.2)]">
                    <span className={`size-full rounded-full transition-all duration-300 ${lens}`} />
                </div>
            </div>

            <div
                className={`relative  rounded-[14px] bg-[#272727] bg-gradient-to- from-[#1f1f1f] via-[#2a2e34] to-[#1e2126] p-1 shadow-[0_0.5px_0px_rgba(255,255,255,0.2),inset_0_1px_5px_rgba(0,0,0,0.8)]`}
            >
                <div
                    className="relative overflow-hidden rounded-[11px] border-black bg-[#0f0f0f] shadow-[inset_0_10px_22px_rgba(0,0,0,0.95)] [perspective:560px]"
                    style={{ height: drumHeight, borderWidth: compact ? 3 : 4 }}
                >
                    <div
                        className={`pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300 ${wellBloom[value]}`}
                    />
                    <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[rgba(0,0,0,0.65)] via-[rgba(255,255,255,0.04)] to-[rgba(0,0,0,0.75)] shadow-[inset_0_5px_12px_rgba(0,0,0,0.85)]" />
                    <div
                        className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.35,0.64,1)] [transform-style:preserve-3d]"
                        style={{ transform: `rotateX(${rotate}deg)` }}
                    >
                        {permissionLevels.map((level, i) => {
                            const faces = [0, 90, 180];
                            return (
                                <div
                                    key={level.id}
                                    className="absolute inset-0 grid place-items-center bg-[#252525] shadow-[inset_0_4px_10px_rgba(0,0,0,0.85)] [backface-visibility:hidden]"
                                    style={{ transform: `rotateX(${faces[i]}deg) translateZ(${drumDepth}px)` }}
                                >
                                    <span
                                        className={`px-0.5 text-center text-[length:clamp(8px,2.2vw,10px)] font-bold tracking-[0.2em] ${drumGlow[level.id]}`}
                                    >
                                        {level.drum}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div
                className={`relative rounded-[10px] border- bg-[#1f1f1f] border-t-[#3a3f47] border- border-l-[#454b54] border- border-r-[#1e2126] border-b border-b-[#5a5a5a] bg-gradient-to- from-[#4a5058] via-[#353940] to-[#2a2e34] shadow-[inset_0_5px_5px_rgba(0,0,0,0.8)] ${compact ? " p-2" : " p-1.5"}`}
            >
                <div className={permissionRadioInput} role="presentation">
                    {permissionLevels.map((level, i) => {
                        const pressed = value === level.id;
                        const inputId = `relay-permission-${level.id}`;
                        const round =
                            i === 0
                                ? "rounded-tl-[6px] rounded-bl-[6px]"
                                : i === permissionLevels.length - 1
                                    ? "rounded-tr-[6px] rounded-br-[6px]"
                                    : "";

                        return (
                            <div
                                key={level.id}
                                className={`w-full border-[1.5px] border-black has-[:checked]:border-transparent ${round}`}
                            >
                                <label
                                    htmlFor={inputId}
                                    aria-label={level.drum}
                                    className={`${permissionRadioLabel} ${permissionRadioBeforeChecked[level.id]} ${round} ${compact ? "!h-8" : ""}`}
                                >
                                    <input
                                        type="radio"
                                        id={inputId}
                                        name="relay-permission"
                                        className="sr-only"
                                        checked={pressed}
                                        onChange={() => onChange(level.id)}
                                    />
                                    <span
                                        className={
                                            pressed
                                                ? `relative z-[1] text-[11px] font-extrabold uppercase leading-none tracking-[0.12em] transition-all duration-100 ${keyGlow[level.id]}`
                                                : permissionRadioText
                                        }
                                    >
                                        {level.key}
                                    </span>
                                </label>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function Panel({
    title,
    icon,
    children,
    compact,
    className,
    contentClassName,
    fill = true,
}: {
    title: string;
    icon: ReactNode;
    children: ReactNode;
    compact?: boolean;
    /** Posición en grid, altura (`h-[…]`, `max-h-[…]`), etc. */
    className?: string;
    /** Clases del cuerpo interior del panel. */
    contentClassName?: string;
    /** Si es false, no aplica `h-full` (útil con altura fija en `className`). */
    fill?: boolean;
}) {
    return (
        <section
            className={cn(
                "flex min-h-0 flex-col overflow-hidden rounded-md border border-neutral-800 bg-[#1e1e1e] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
                fill && "h-full",
                compact ? "p-2.5" : "p-4",
                className,
            )}
        >
            <h2
                className={cn(
                    "flex shrink-0 items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-white/75",
                    compact ? "mb-1.5" : "mb-3",
                )}
            >
                {icon}
                {title}
            </h2>
            <div className={cn("flex min-h-0 flex-1 flex-col overflow-hidden", contentClassName)}>{children}</div>
        </section>
    );
}

function parseKnobFieldInput(raw: string, min: number, max: number, step: number): number | null {
    const cleaned = raw.trim().replace(/[^\d.-]/g, "");
    if (cleaned === "" || cleaned === "-" || cleaned === ".") return null;
    const parsed = Number(cleaned);
    if (!Number.isFinite(parsed)) return null;

    let next = Math.min(max, Math.max(min, parsed));
    if (step > 0) {
        const snapped = Math.round(next / step) * step;
        next = Math.min(max, Math.max(min, snapped));
    }
    return next;
}

function LabeledKnob({
    label,
    value,
    min,
    max,
    step,
    display,
    accent,
    onChange,
    compact,
}: {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    display: string;
    accent: string;
    onChange: (value: number) => void;
    compact?: boolean;
}) {
    const [fieldText, setFieldText] = useState(display);
    const editingRef = useRef(false);

    useEffect(() => {
        if (!editingRef.current) setFieldText(display);
    }, [display]);

    const commitField = () => {
        const parsed = parseKnobFieldInput(fieldText, min, max, step);
        if (parsed !== null) {
            onChange(parsed);
        } else {
            setFieldText(display);
        }
        editingRef.current = false;
    };

    return (
        <div className={`flex flex-col items-center ${compact ? "gap-1" : "gap-2"}`}>
            <p className={`tracking-[0.14em] text-white/45 ${compact ? "text-[9px]" : "text-[10px]"}`}>{label}</p>
            <Knob compact={compact} label={label} value={value} min={min} max={max} step={step} accent={accent} onChange={onChange} />
            <div className="flex w-min items-center justify-center">
                <input
                    type="text"
                    inputMode="decimal"
                    aria-label={label}
                    aria-valuemin={min}
                    aria-valuemax={max}
                    aria-valuenow={value}
                    min={min}
                    max={max}
                    step={step}
                    className="w-[52px] rounded-xs bg-[#191919] py-0.5 text-center text-[12px] text-neutral-400 outline-none shadow-[inset_0_-0.5px_0_rgba(255,255,255,0.2),inset_0_1px_3px_1.5px_rgba(0,0,0,0.4)]"
                    value={fieldText}
                    onChange={(event) => setFieldText(event.target.value)}
                    onFocus={() => {
                        editingRef.current = true;
                    }}
                    onBlur={commitField}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            event.currentTarget.blur();
                        }
                        if (event.key === "Escape") {
                            setFieldText(display);
                            editingRef.current = false;
                            event.currentTarget.blur();
                        }
                    }}
                />
            </div>
        </div>
    );
}


function Knob({
    label,
    value,
    min,
    max,
    step,
    accent,
    onChange,
    compact,
}: {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    accent: string;
    onChange: (value: number) => void;
    compact?: boolean;
}) {
    const drag = useRef<{ y: number; value: number } | null>(null);
    const angle = -135 + ((value - min) / (max - min)) * 270;

    const move = (event: ReactPointerEvent<HTMLButtonElement>) => {
        if (!drag.current) return;
        const next = drag.current.value + (drag.current.y - event.clientY) * step;
        onChange(Math.min(max, Math.max(min, next)));
    };

    return (
        <button
            type="button"
            aria-label={label}
            className="touch-none border-0 bg-transparent p-0 outline-none [-webkit-tap-highlight-color:transparent] focus:outline-none focus-visible:outline-none focus-visible:ring-0"
            onPointerDown={(event) => {
                drag.current = { y: event.clientY, value };
                try {
                    event.currentTarget.setPointerCapture(event.pointerId);
                } catch {
                    /* Pointer capture is only available for a real pointer. */
                }
            }}
            onPointerMove={move}
            onPointerUp={() => {
                drag.current = null;
            }}
            onKeyDown={(event) => {
                if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
                event.preventDefault();
                const delta = (event.key === "ArrowUp" ? 1 : -1) * Math.max(step * 8, (max - min) / 24);
                onChange(Math.min(max, Math.max(min, value + delta)));
            }}
        >
            <RelayKnobThumb size={compact ? 56 : 68} accent={accent} indicatorRotationDeg={angle} />
        </button>
    );
}


function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
    const inputId = useId();
    const gripBar =
        "block rounded-[2px] bg-[#151515] shadow-[0_0.7px_0_rgba(255,255,255,0.25)]";

    return (
        <div className="relative box-border h-[25px] w-[105px] shrink-0 rounded-xs bg-[#0d0d0d] p-[1.5px] shadow-[inset_0_1px_1px_1px_rgba(0,0,0,0.5),0_0.5px_0_rgba(255,255,255,0.2)] has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-white/25">
            <input
                id={inputId}
                type="checkbox"
                role="switch"
                aria-label={label}
                checked={checked}
                onChange={(event) => onChange(event.target.checked)}
                className="absolute z-[1] h-full w-full cursor-pointer bg-[#151515] opacity-0"
            />
            <label
                htmlFor={inputId}
                className={`relative block h-full w-1/2 bg-gradient-to-b from-[#2c2c2c] to-[#242323]  rounded-[1px] bg-[#1b1c1c] shadow-[inset_0_0.7px_0_rgba(255,255,255,0.2)] transition-all duration-500 ease-in-out ${checked ? "left-1/2" : "left-0"
                    }`}
            >
                <span
                    className={`ml-1 inline-block size-[3px] align-middle rounded-full bg-white transition-all duration-500 ease-in-out ${checked
                        ? "shadow-[0_0_3px_1px_rgba(15,165,70,0.9),0_0_1px_1px_rgba(15,165,70,0.9)]"
                        : "shadow-[0_0_3px_2px_rgba(165,15,15,0.9),0_0_1px_1px_rgba(165,15,15,0.3)]"
                        }`}
                    aria-hidden
                />
                <span className="inline-block h-full w-0 align-middle" aria-hidden />
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden>
                    <span className={`relative block h-3 w-[2.5px] ${gripBar}`}>
                        <span className={`absolute top-0 left-[-7px] h-full w-[2.5px] ${gripBar}`} />
                        <span className={`absolute top-0 left-[7px] h-full w-[2.5px] ${gripBar}`} />
                    </span>
                </span>
            </label>
        </div>
    );
}

function Spark() {
    return (
        <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true">
            <path d="M8 1.2 9.1 6.2 14 8 9.1 9.8 8 14.8 6.9 9.8 2 8l4.9-1.8L8 1.2Z" />
        </svg>
    );
}

function Wave() {
    return (
        <svg viewBox="0 0 72 18" className="h-4 w-16 text-[#7dffb2]" fill="none" aria-hidden="true">
            <path d="M1 10h6l3-6 4 12 3-8 4 6h8l3-7 4 10 3-5h8l3-4 4 7h10" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
    );
}




// function Knob({
//     label,
//     value,
//     min,
//     max,
//     step,
//     accent,
//     onChange,
// }: {
//     label: string;
//     value: number;
//     min: number;
//     max: number;
//     step: number;
//     accent: string;
//     onChange: (value: number) => void;
// }) {
//     const drag = useRef<{ y: number; value: number } | null>(null);
//     const angle = -135 + ((value - min) / (max - min)) * 270;

//     const move = (event: ReactPointerEvent<HTMLButtonElement>) => {
//         if (!drag.current) return;
//         const next = drag.current.value + (drag.current.y - event.clientY) * step;
//         onChange(Math.min(max, Math.max(min, next)));
//     };

//     const indicatorGlow = `0 0 12px ${accent}, 0 0 5px ${accent}, inset 0 1px 0 rgba(255,255,255,0.55)`;

//     return (
//         <div className="flex items-center justify-center rounded-full bg-[#242424] p-1.5 shadow-[inset_0_3px_5px_rgba(0,0,0,0.9)]">
//             <button
//                 type="button"
//                 aria-label={label}
//                 className="relative size-[68px] touch-none rounded-full border border-black bg-[radial-gradient(circle_at_50%_32%,#585858,#2a2a2a_56%,#141414)] bg-gradient-to-b from-[#3a3a3a] to-[#232323] p-1.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_15px_10px_rgba(0,0,0,0.55)]"
//                 onPointerDown={(event) => {
//                     drag.current = { y: event.clientY, value };
//                     try {
//                         event.currentTarget.setPointerCapture(event.pointerId);
//                     } catch {
//                         /* Pointer capture is only available for a real pointer. */
//                     }
//                 }}
//                 onPointerMove={move}
//                 onPointerUp={() => {
//                     drag.current = null;
//                 }}
//                 onKeyDown={(event) => {
//                     if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
//                     event.preventDefault();
//                     const delta = (event.key === "ArrowUp" ? 1 : -1) * Math.max(step * 8, (max - min) / 24);
//                     onChange(Math.min(max, Math.max(min, value + delta)));
//                 }}
//             >
//                 <div className="relative h-full w-full overflow-hidden rounded-full border-[2.5px] border-black shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
//                     <span
//                         className="absolute inset-0 rounded-full bg-[conic-gradient(from_218deg_at_50%_50%,#161616_0deg,#2b2b2b_52deg,#5a5a5a_78deg,#6e6e6e_92deg,#3d3d3d_118deg,#1a1a1a_162deg,#484848_204deg,#626262_246deg,#323232_298deg,#161616_360deg)]"
//                         aria-hidden
//                     />
//                     <span
//                         className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_38%_30%,rgba(255,255,255,0.1),transparent_44%),radial-gradient(circle_at_70%_84%,rgba(0,0,0,0.32),transparent_54%)]"
//                         aria-hidden
//                     />
//                     <span
//                         className="absolute inset-0 rounded-full bg-[#2a2a2a]/25 mix-blend-multiply"
//                         aria-hidden
//                     />
//                     <span
//                         className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,transparent_52%,rgba(0,0,0,0.28)_100%)]"
//                         aria-hidden
//                     />
//                     <span
//                         className="pointer-events-none absolute inset-[3px] rounded-full border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]"
//                         aria-hidden
//                     />
//                     <span className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
//                         <span
//                             className="absolute top-[6px] left-1/2 h-[7px] w-[15px] -translate-x-1/2 rounded-full"
//                             style={{ background: accent, boxShadow: indicatorGlow }}
//                         />
//                     </span>
//                 </div>
//             </button>
//         </div>
//     );
// }





// function Knob({
//     label,
//     value,
//     min,
//     max,
//     step,
//     accent,
//     onChange,
// }: {
//     label: string;
//     value: number;
//     min: number;
//     max: number;
//     step: number;
//     accent: string;
//     onChange: (value: number) => void;
// }) {
//     const drag = useRef<{ y: number; value: number } | null>(null);
//     const angle = -135 + ((value - min) / (max - min)) * 270;

//     const move = (event: ReactPointerEvent<HTMLButtonElement>) => {
//         if (!drag.current) return;
//         const next = drag.current.value + (drag.current.y - event.clientY) * step;
//         onChange(Math.min(max, Math.max(min, next)));
//     };

//     return (
//         <div className="p-1.5 bg-[#242424] shadow-[inset_0_3px_5px_rgba(0,0,0,0.9)] rounded-full flex items-center justify-center">
//             <button
//                 type="button"
//                 aria-label={label}
//                 className="relative size-[68px] border p-1.5  border-black rounded-full bg-[radial-gradient(circle_at_50%_35%,#5a5a5a,#161616_62%,#0c0c0c) bg-gradient-to-b from-[#3e3e3e] to-[#232323] shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_15px_10px_rgba(0,0,0,0.55)]"
//                 onPointerDown={(event) => {
//                     drag.current = { y: event.clientY, value };
//                     try {
//                         event.currentTarget.setPointerCapture(event.pointerId);
//                     } catch {
//                         /* Pointer capture is only available for a real pointer. */
//                     }
//                 }}
//                 onPointerMove={move}
//                 onPointerUp={() => {
//                     drag.current = null;
//                 }}
//                 onKeyDown={(event) => {
//                     if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
//                     event.preventDefault();
//                     const delta = (event.key === "ArrowUp" ? 1 : -1) * Math.max(step * 8, (max - min) / 24);
//                     onChange(Math.min(max, Math.max(min, value + delta)));
//                 }}
//             >
//                 <div className="absolute w-[80%] h-[80%] border-[2.5px] border-[#1c1c1c] z-50 rounded-full shadow-[inset_0_0.6px_1px_rgba(255,255,255,0.3),0_0.6px_0px_rgba(255,255,255,0.3)]">

//                 </div>
//                 <div className="absolute inset-0 z-50 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]">

//                 </div>
//                 <div className="w-full h-full bg-[#2c2c2c] rounded-full border-[2.5px] border-black shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">

//                     {/* <span className="absolute inset-[7px] rounded-full bg-[radial-gradient(circle_at_50%_40%,#3a3a3a,#141414)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.16)]" /> */}
//                     <span className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
//                         <span className="absolute top-2 left-1/2 h-3 w-1 -translate-x-1/2 rounded-full" style={{ background: accent, boxShadow: `0 0 8px ${accent}` }} />
//                     </span>
//                 </div>
//             </button>
//         </div>
//     );
// }





// function Knob({
//     label,
//     value,
//     min,
//     max,
//     step,
//     accent,
//     onChange,
// }: {
//     label: string;
//     value: number;
//     min: number;
//     max: number;
//     step: number;
//     accent: string;
//     onChange: (value: number) => void;
// }) {
//     const drag = useRef<{ y: number; value: number } | null>(null);
//     const angle = -135 + ((value - min) / (max - min)) * 270;

//     const move = (event: ReactPointerEvent<HTMLButtonElement>) => {
//         if (!drag.current) return;
//         const next = drag.current.value + (drag.current.y - event.clientY) * step;
//         onChange(Math.min(max, Math.max(min, next)));
//     };

//     const indicatorGlow = `0 0 12px ${accent}, 0 0 5px ${accent}, inset 1px 0px 0.5px rgba(0,0,0,0.6)`;

//     return (
//         <div className="flex items-center justify-center rounded-full bg-[#242424] p-1.5 shadow-[inset_0_3px_5px_rgba(0,0,0,0.9)]">
//             <button
//                 type="button"
//                 aria-label={label}
//                 className="relative flex items-center border-2 border-black justify-center size-[68px] touch-none rounded-full  bg-[radial-gradient(circle_at_50%_32%,#585858,#2a2a2a_56%,#141414)] bg-gradient-to-b from-[#3a3a3a] to-[#232323] p- shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_15px_10px_rgba(0,0,0,0.55)]"
//                 onPointerDown={(event) => {
//                     drag.current = { y: event.clientY, value };
//                     try {
//                         event.currentTarget.setPointerCapture(event.pointerId);
//                     } catch {
//                         /* Pointer capture is only available for a real pointer. */
//                     }
//                 }}
//                 onPointerMove={move}
//                 onPointerUp={() => {
//                     drag.current = null;
//                 }}
//                 onKeyDown={(event) => {
//                     if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
//                     event.preventDefault();
//                     const delta = (event.key === "ArrowUp" ? 1 : -1) * Math.max(step * 8, (max - min) / 24);
//                     onChange(Math.min(max, Math.max(min, value + delta)));
//                 }}
//             >
//                 <div className="absolute w-[80%] h-[80%] border-[2.5px] border-[#1c1c1c] z-50 rounded-full shadow-[inset_0_0.6px_1px_rgba(255,255,255,0.3),0_0.6px_0px_rgba(255,255,255,0.3)]">

//                 </div>
//                 <div className="absolute inset-0 z-50 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]">

//                 </div>
//                 <div className="relative h-full w-full overflow-hidden rounded-full  shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
//                     <span
//                         className="absolute inset-0 rounded-full bg-[conic-gradient(from_218deg_at_50%_50%,#161616_0deg,#2b2b2b_52deg,#5a5a5a_78deg,#6e6e6e_92deg,#3d3d3d_118deg,#1a1a1a_162deg,#484848_204deg,#626262_246deg,#323232_298deg,#161616_360deg)]"
//                         aria-hidden
//                     />
//                     <span
//                         className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_38%_30%,rgba(255,255,255,0.1),transparent_44%),radial-gradient(circle_at_70%_84%,rgba(0,0,0,0.32),transparent_54%)]"
//                         aria-hidden
//                     />
//                     <span
//                         className="absolute inset-0 rounded-full bg-[#2a2a2a]/25 mix-blend-multiply"
//                         aria-hidden
//                     />
//                     <span
//                         className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,transparent_52%,rgba(0,0,0,0.28)_100%)]"
//                         aria-hidden
//                     />
//                     {/* <span
//                         className="pointer-events-none absolute inset-[3px] rounded-full border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]"
//                         aria-hidden
//                     /> */}
//                     <span className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
//                         <span
//                             className="absolute top-[10px] left-1/2 h-[14px] w-[4px] -translate-x-1/2 rounded-full"
//                             style={{ background: accent, boxShadow: indicatorGlow }}
//                         />
//                     </span>
//                 </div>
//             </button>
//         </div>
//     );
// }




// function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
//     return (
//         <label
//             className="relative z-[1] inline-block h-6 w-12 shrink-0 cursor-pointer [-webkit-tap-highlight-color:transparent] has-[:focus-visible]:rounded-[50px] has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[rgba(255,183,0,0.45)]"
//         >
//             <input
//                 type="checkbox"
//                 role="switch"
//                 aria-label={label}
//                 checked={checked}
//                 onChange={(event) => onChange(event.target.checked)}
//                 className="peer sr-only"
//             />
//             <span
//                 className={`absolute inset-0 overflow-hidden rounded-[50px] border bg-gradient-to-b from-[#111] to-[#1a1a1a] transition-all duration-500 ease-out ${checked
//                     ? "border-[rgba(255,183,0,0.2) border-black  shadow-[0_2px_6px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(0,0,0,0.8),inset_0_0_10px_rgba(255,183,0,0.4)]"
//                     : "border-white/5 shadow-[0_2px_6px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(0,0,0,0.8),inset_0_-1px_1px_rgba(255,255,255,0.1)]"
//                     }`}
//             >
//                 <span
//                     className={`absolute  top-0 h-full w-1/2 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/5 to-transparent transition-[left] ${checked ? "left-[150%] duration-[800ms] ease-in-out" : "left-[-100%] duration-500 ease-out"
//                         }`}
//                     aria-hidden
//                 />
//             </span>
//             <span
//                 className={`absolute top-[3px] left-[3px] z-[2] flex size-[18px] items-center justify-center rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.5),inset_0_0.5px_1px_rgba(255,255,255,0.3)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${checked
//                     ? "translate-x-[24px] bg-[conic-gradient(from_220deg,#444,#222,#555,#222,#444)]"
//                     : "translate-x-0 bg-[conic-gradient(from_180deg,#444,#222,#555,#222,#444)]"
//                     }`}
//             >
//                 <div className="w-full  aspect-square h-full flex items-center justify-center">
//                     <span
//                         className={`rounded-full transition-all duration-500 ease-out  ${checked
//                             ? "size-[7px] bg-[#c99000] shadow-[0_0_6px_#ffb700,inset_0_0.5px_2px_rgba(255,255,255,0.5) shadow-[inset_0_0.5px_3px_2px_rgba(0,0,0,0.2),0_0_10px_rgba(255,167,38,0.35)"
//                             : "size-[7px] bg-[#343434] shadow-[inset_0_0.5px_1px_rgba(0,0,0,0.7),_0_0.3px_0px_rgba(255,255,255,0.3)]"
//                             }`}
//                         aria-hidden
//                     />
//                 </div>
//             </span>
//         </label>
//     );
// }