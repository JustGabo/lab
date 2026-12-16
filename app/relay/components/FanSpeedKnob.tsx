"use client";

import { useId, useState } from "react";
import { RelayKnobThumb } from "@/app/relay/components/RelayKnobThumb";

export type FanSpeed = "off" | "1" | "2" | "3" | "4" | "5";

const FAN_ACCENT = "#ff6b2e";

const POINTER_DEG: Record<FanSpeed, number> = {
    off: -90,
    1: -30,
    2: 30,
    3: 90,
    4: 150,
    5: 210,
};

const DIVIDER_DEG = [-120, -60, 0, 60, 120, 180] as const;

const SPEEDS: {
    id: FanSpeed;
    label: string;
    slotDeg: number;
    textCounterDeg: number;
}[] = [
    { id: "off", label: "OFF", slotDeg: -90, textCounterDeg: 90 },
    { id: "1", label: "1", slotDeg: -30, textCounterDeg: 30 },
    { id: "2", label: "2", slotDeg: 30, textCounterDeg: -30 },
    { id: "3", label: "3", slotDeg: 90, textCounterDeg: -90 },
    { id: "4", label: "4", slotDeg: 150, textCounterDeg: -150 },
    { id: "5", label: "5", slotDeg: 210, textCounterDeg: -210 },
];

const DEFAULT_DIAMETER = 200;

export function FanSpeedKnob({
    value,
    onChange,
    diameter = DEFAULT_DIAMETER,
    ariaLabel = "Fan speed",
}: {
    value?: FanSpeed;
    onChange?: (speed: FanSpeed) => void;
    diameter?: number;
    ariaLabel?: string;
}) {
    const groupId = useId();
    const [internal, setInternal] = useState<FanSpeed>("off");
    const speed = value ?? internal;
    const pointerDeg = POINTER_DEG[speed];

    const setSpeed = (next: FanSpeed) => {
        if (value === undefined) setInternal(next);
        onChange?.(next);
    };

    const rotateTransition = "transition-transform duration-500 ease-out";
    const pointerTransform = { transform: `rotate(${pointerDeg}deg)` };
    const thumbTransform = { transform: `translate(-50%, -50%) rotate(${pointerDeg}deg)` };
    const scale = diameter / DEFAULT_DIAMETER;
    const innerDiameter = Math.round(DEFAULT_DIAMETER * 0.96 * scale);
    const thumbSize = Math.round(88 * scale);
    const innerRadius = innerDiameter / 2;
    const thumbOuterR = thumbSize / 2 + Math.round(7 * scale);
    const labelEdgeInset = Math.round(16 * scale);
    const labelRadius = Math.round(
        Math.max(thumbOuterR + Math.round(10 * scale), innerRadius - labelEdgeInset),
    );
    const labelArmH = Math.round(28 * scale);
    const pointerHeight = Math.round(96 * scale);
    const pointerMargin = -pointerHeight / 2;
    const glowSize = Math.round(96 * scale);

    return (
        <div
            className="relative mx-auto select-none font-mono"
            style={{ width: diameter, height: diameter }}
            data-speed={speed}
            role="group"
            aria-label={ariaLabel}
        >
            <div className="relative size-full rounded-full bg-[radial-gradient(ellipse_at_center,#2a2a2a_0%,#121212_68%,#0a0a0a_100%)] shadow-[inset_0_2px_4px_rgba(255,255,255,0.06),inset_0_-6px_14px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.04)]">
                <div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,#303030_0%,#121212_72%,#101010_100%)] shadow-[inset_0_4px_10px_rgba(0,0,0,0.60),inset_0_-1px_0_rgba(255,255,255,0.04)]"
                    style={{ width: innerDiameter, height: innerDiameter }}
                >
                    {DIVIDER_DEG.map((deg) => (
                        <hr
                            key={deg}
                            className="pointer-events-none absolute left-0 top-1/2 z-[2] m-0 h-0 w-full border-0 border-t border-b border-t-[rgba(12,12,14,0.95)] border-b-[rgba(58,60,64,0.32)]"
                            style={{ transform: `rotate(${deg}deg)` }}
                        />
                    ))}
                    <div className="absolute inset-0 z-[3] size-full overflow-visible">
                        {SPEEDS.map((item) => {
                            const inputId = `${groupId}-${item.id}`;
                            const active = speed === item.id;
                            return (
                                <label
                                    key={item.id}
                                    htmlFor={inputId}
                                    className="absolute left-1/2 top-1/2 z-[6] cursor-pointer overflow-visible"
                                    style={{
                                        width: labelRadius,
                                        height: labelArmH,
                                        marginTop: -labelArmH / 2,
                                        transformOrigin: "0% 50%",
                                        transform: `rotate(${item.slotDeg}deg)`,
                                    }}
                                >
                                    <span
                                        className={`absolute top-1/2 right-0 block min-w-[1.5em] text-center font-bold transition-[color,text-shadow] duration-300 ease-out ${
                                            active
                                                ? "text-[#ff7a35] [text-shadow:0_0_10px_rgba(255,122,53,0.95),0_0_22px_rgba(255,72,0,0.55)]"
                                                : "text-[#484848] [text-shadow:0_1px_0_rgba(0,0,0,0.5)]"
                                        }`}
                                        style={{
                                            transform: `translate(50%, -50%) rotate(${item.textCounterDeg}deg)`,
                                            fontSize: scale < 0.85 ? "10px" : "12px",
                                        }}
                                    >
                                        {item.label}
                                    </span>
                                </label>
                            );
                        })}
                        {SPEEDS.map((item) => {
                            const inputId = `${groupId}-${item.id}`;
                            return (
                                <input
                                    key={item.id}
                                    id={inputId}
                                    name={groupId}
                                    type="radio"
                                    checked={speed === item.id}
                                    onChange={() => setSpeed(item.id)}
                                    tabIndex={speed === item.id ? 0 : -1}
                                    className="pointer-events-none absolute opacity-0"
                                />
                            );
                        })}
                        <div
                            className={`pointer-events-none absolute left-1/2 top-1/2 z-[1] w-1/2 origin-[0%_50%] ${rotateTransition}`}
                            style={{ ...pointerTransform, height: pointerHeight, marginTop: pointerMargin }}
                            aria-hidden
                        >
                            <span
                                className="absolute left-2 top-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,120,55,0.2)_0%,rgba(255,94,0,0.1)_45%,rgba(255,72,0,0)_78%)]"
                                style={{ width: glowSize, height: glowSize }}
                                aria-hidden
                            />
                        </div>
                        <div
                            className={`pointer-events-none absolute left-1/2 top-1/2 z-[5] origin-center ${rotateTransition}`}
                            style={thumbTransform}
                            aria-hidden
                        >
                            <RelayKnobThumb accent={FAN_ACCENT} size={thumbSize} indicatorRotationDeg={90} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}