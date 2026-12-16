import { Instrument_Serif } from "next/font/google";

const display = Instrument_Serif({
    subsets: ["latin"],
    weight: "400",
});

export default function TrainPage() {
    return (
        <main className="flex h-dvh flex-col overflow-hidden bg-[#efefef] text-[#1a1a1a]">
            <section className="mx-auto  w-full max-w-[1460px] pt-8 lg:pt-10">
                <div className="mb-8 border-t border-[#1a1a1a]/12 lg:mb-12" />
                <div className="grid grid-cols-4 gap-x-4 sm:grid-cols-6 sm:gap-x-6 lg:grid-cols-12">
                    <h1
                        className={`font-serif col-span-full font-medium text-[70px] leading-[0.95] tracking-[-0.03em] lg:col-span-7`}
                    >
                        Your Traker's here.
                    </h1>
                    <div className="col-span-full mt-6 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:self-end">
                        <p className="max-w-[440px] text-[17px] leading-[1.55] text-[#666]">
                            A mark, not a feed. Leave word of what you&apos;d keep on Traker,
                            and we&apos;ll answer when the page can hold it.
                        </p>
                        <button
                            type="button"
                            className="mt-8 bg-[#1a1a1a] px-4 py-2.5 font-light text-[11px] uppercase tracking-[0.08em] text-white"
                        >
                            Request an invite
                        </button>
                    </div>
                </div>
            </section>

            <section className="mt-auto border-t border-[#1a1a1a]/12">
                <div className="mx-auto grid w-full max-w-[1460px] grid-cols-4 gap-x-4 gap-y-6 pt-10 pb-4 sm:grid-cols-6  lg:grid-cols-12 ">
                    <p className="col-span-full max-w-[560px] text-[11px] leading-[1.6] text-[#666]/60 lg:col-span-6">
                        A mark pressed into the page, carried by light and shadow rather
                        than ink. Train is a study of that surface. If one of these is
                        yours and you&apos;d like it off this page, write and it comes down.
                    </p>
                    <footer className="col-span-full flex flex-col items-start gap-2 text-[11px] text-[#666]/60 lg:col-span-5 lg:col-start-8 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-x-4">
                        <p className="flex items-center gap-3 lg:col-start-1 lg:row-start-1">
                            <span>Terms</span>
                            <span>Privacy</span>
                        </p>
                        <p className="lg:col-start-1 lg:row-start-2">
                            © 2026 Train. All rights reserved.
                        </p>
                        {/* <div className="flex items-center gap-4 lg:col-start-2 lg:row-start-1 lg:justify-self-end">
                            <MoonIcon />
                            <XIcon />
                        </div> */}
                    </footer>
                </div>
                <div className="mx-auto w-full max-w-[1480px] pr-8 ">
                    <DebossFilter />
                    <p
                        className={`-mb-[0.14em] font-medium font-serif w-max whitespace-nowrap text-[385px] leading-none tracking-[-0.04em]`}
                        style={{
                            color: "color-mix(in oklab, #efefef, black 4%)",
                            filter: "url(#train-deboss)",
                        }}
                    >
                        TRAKER
                    </p>
                </div>
            </section>
        </main>
    );
}

function DebossFilter() {
    return (
        <svg aria-hidden="true" className="absolute h-0 w-0">
            <filter
                id="train-deboss"
                x="-2%"
                y="-6%"
                width="104%"
                height="116%"
                colorInterpolationFilters="sRGB"
            >
                    <feOffset in="SourceAlpha" dy="1.15" result="down" />
                    <feGaussianBlur in="down" stdDeviation="0.65" result="downSoft" />
                    <feComposite in="SourceAlpha" in2="downSoft" operator="out" result="topBand" />
                    <feFlood floodColor="#000000" floodOpacity="0.22" result="shadeInk" />
                    <feComposite in="shadeInk" in2="topBand" operator="in" result="innerShade" />

                    <feOffset in="SourceAlpha" dy="-0.6" result="up" />
                    <feGaussianBlur in="up" stdDeviation="0.38" result="upSoft" />
                    <feComposite in="SourceAlpha" in2="upSoft" operator="out" result="bottomBand" />
                    <feFlood floodColor="#ffffff" floodOpacity="0.55" result="lightInk" />
                    <feComposite in="lightInk" in2="bottomBand" operator="in" result="innerLight" />

                    <feOffset in="SourceAlpha" dy="3" result="deep" />
                    <feGaussianBlur in="deep" stdDeviation="2.1" result="deepSoft" />
                    <feComposite in="SourceAlpha" in2="deepSoft" operator="out" result="floorBand" />
                    <feFlood floodColor="#000000" floodOpacity="0.035" result="floorInk" />
                    <feComposite in="floorInk" in2="floorBand" operator="in" result="floor" />

                    <feOffset in="SourceAlpha" dy="0.6" result="lipDown" />
                    <feComposite in="lipDown" in2="SourceAlpha" operator="out" result="lipBand" />
                    <feFlood floodColor="#ffffff" floodOpacity="0.9" result="lipInk" />
                    <feComposite in="lipInk" in2="lipBand" operator="in" result="lip" />

                    <feMerge>
                        <feMergeNode in="lip" />
                        <feMergeNode in="SourceGraphic" />
                        <feMergeNode in="floor" />
                        <feMergeNode in="innerShade" />
                        <feMergeNode in="innerLight" />
                    </feMerge>
            </filter>
        </svg>
    );
}

function MoonIcon() {
    return (
        <svg viewBox="0 0 256 256" className="size-3.5" fill="currentColor" aria-hidden="true">
            <path d="M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z" />
        </svg>
    );
}

function XIcon() {
    return (
        <svg viewBox="0 0 256 256" className="size-3.5" fill="currentColor" aria-hidden="true">
            <path d="M214.75,211.71,145.08,120.17l66.3-76.6A8,8,0,0,0,199.62,32.4L136.4,105.3,82.38,32.4A8,8,0,0,0,69.62,43.57l63.67,82.54L63.3,204.4a8,8,0,1,0,12.16,10.4l66.22-76.5,55.7,72.2a8,8,0,0,0,12.76-9.79Z" />
        </svg>
    );
}
