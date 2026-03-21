import React from "react";
import Image from "next/image";

const BuiltTo = () => {
    return (
        <section className="w-full bg-neutral-100 text-black px-4 md:px-5  py-16 md:py-24">
            {/* Top headline */}
            <div className="flex items-end gap-6 ">
                <div className="flex flex-col gap-3 w-full">
                    <div className="flex items-center justify-between">
                        <h2 className="text-7xl font-bold uppercase">
                            Built
                        </h2>
                        <h2 className="text-7xl font-bold uppercase">
                            To
                        </h2>
                    </div>
                    <div className="relative w-full h-[50vh] overflow-hidden">
                        <Image
                            src="/daniels/bmw.jpg"
                            alt="Close-up of carbon fiber texture and checker pattern"
                            fill
                            className="object-cover grayscale"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </div>
                </div>

                <div className="w-[45%] h-[50vh]">
                    {/* Left image */}

                    {/* Copy */}
                    <div className="flex flex-col justify-between h-full  items-center text-center">
                        <p className="max-w-xs md:max-w-sm text-[11px] font-semibold text-center tracking-[0.10em] text-balance leading-relaxed uppercase text-black/80">
                            Carbon fibre aero engineered for real roads. Layered
                            weaves, reinforced mounting points, and profiles
                            tuned to manage airflow where it matters — keeping
                            your car planted, not just looking fast.
                        </p>
                        <span className="mt-8 text-[10px] tracking-[0.3em] font-semibold uppercase text-black/60">
                            [ Materials &amp; Construction ]
                        </span>
                    </div>

                    {/* Right image */}
                </div>

                <div className="flex flex-col gap-3 w-full">
                    <div className="flex items-center justify-between">
                        <h2 className="text-7xl font-bold uppercase">
                            Last
                        </h2>
                        <h2 className="text-7xl font-bold uppercase">
                            Longer
                        </h2>
                    </div>
                    <div className="relative w-full h-[50vh] overflow-hidden">
                        <Image
                            src="/daniels/bmw.jpg"
                            alt="Detail of carbon fiber splitter hanging in the workshop"
                            fill
                            className="object-cover grayscale"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </div>
                </div>
            </div>

            {/* Content row: left image / copy / right image */}
        </section>
    );
};

export default BuiltTo;
