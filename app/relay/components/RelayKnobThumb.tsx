type RelayKnobThumbProps = {
    accent: string;
    size?: number;
    /** Degrees for the top capsule indicator; use 0 when the whole thumb rotates externally. */
    indicatorRotationDeg?: number;
    className?: string;
};

export function RelayKnobThumb({
    accent,
    size = 68,
    indicatorRotationDeg = 0,
    className = "",
}: RelayKnobThumbProps) {
    const indicatorGlow = `0 0 12px ${accent}, 0 0 5px ${accent}, inset 1px 0px 0.5px rgba(0,0,0,0.6)`;

    return (
        <div
            className={`flex items-center justify-center rounded-full bg-[#242424] p-1.5 shadow-[inset_0_3px_5px_rgba(0,0,0,0.9)] ${className}`}
        >
            <div
                className="relative flex items-center justify-center rounded-full border-2 border-black bg-[radial-gradient(circle_at_50%_32%,#585858,#2a2a2a_56%,#141414)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_10px_10px_rgba(0,0,0,0.55)]"
                style={{ width: size, height: size }}
            >
                <div className="absolute z-50 h-[80%] w-[80%] rounded-full border-[2.5px] border-[#1c1c1c] shadow-[inset_0_0.6px_1px_rgba(255,255,255,0.3),0_0.6px_0px_rgba(255,255,255,0.3)]" />
                <div className="absolute inset-0 z-50 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.3)]" />
                <div className="relative h-full w-full overflow-hidden rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                    <span
                        className="absolute inset-0 rounded-full bg-[conic-gradient(from_218deg_at_50%_50%,#161616_0deg,#2b2b2b_52deg,#5a5a5a_78deg,#6e6e6e_92deg,#3d3d3d_118deg,#1a1a1a_162deg,#484848_204deg,#626262_246deg,#393939_298deg,#161616_360deg)]"
                        aria-hidden
                    />
                    <span
                        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_38%_30%,rgba(255,255,255,0.1),transparent_44%),radial-gradient(circle_at_70%_84%,rgba(0,0,0,0.32),transparent_54%)]"
                        aria-hidden
                    />
                    <span className="absolute inset-0 rounded-full bg-[#2a2a2a]/25 mix-blend-multiply" aria-hidden />
                    <span
                        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_50%,transparent_52%,rgba(0,0,0,0.28)_100%)]"
                        aria-hidden
                    />
                    <span className="absolute inset-0" style={{ transform: `rotate(${indicatorRotationDeg}deg)` }}>
                        <span
                            className="absolute top-[10px] left-1/2 h-[14px] w-[4px] -translate-x-1/2 rounded-full"
                            style={{ background: accent, boxShadow: indicatorGlow }}
                            aria-hidden
                        />
                    </span>
                </div>
            </div>
        </div>
    );
}