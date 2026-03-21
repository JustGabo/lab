// "use client";

// import React from "react";
// import { Crown, Globe, ShieldCheck } from "lucide-react";

// const REASONS = [
//     {
//         icon: Crown,
//         title: "AI-powered quality",
//         description:
//             "Our AI continuously optimizes your connection—routing traffic, predicting demand, and fixing issues before they affect you.",
//     },
//     {
//         icon: Globe,
//         title: "One dashboard, anywhere",
//         description:
//             "Manage your home or business network from a single place. Real-time insights and controls, whether you're at home or away.",
//     },
//     {
//         icon: ShieldCheck,
//         title: "Secure & private",
//         description:
//             "Your data stays yours. We use industry-standard encryption and never sell or share your network or usage data.",
//     },
// ];

// const WhyToChooseUs = () => {
//     return (
//         <section className="relative z-10 w-full px-6 py-24 md:py-32">
//             <div className="absolute top-0 left-0 w-full h-full bg-black/25 z-10 pointer-events-none" />

//             <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
//                 <div className="flex flex-col justify-between h-full ">
//                     <p className="text-sm md:text-base font-medium uppercase tracking-wider text-neutral-400">
//                         30+ companies
//                         <br />
//                         trust NetPilot
//                     </p>
//                     <h2 className="mt-6 capitalize text-4xl font-bold leading-none tracking-tight text-white  md:text-8xl">
//                         Why
//                         <br />
//                         choose
//                         <br />
//                         NetPilot
//                     </h2>
//                 </div>

//                 <div className="flex flex-col h-[70vh] gap-8">
//                     {REASONS.map(({ icon: Icon, title, description }) => (
//                         <div
//                             key={title}
//                             className="flex gap-5 h-full"
//                         >
//                             <div className="flex flex-col items-start h-full">
//                                 <div className="flex mb-auto h-12 w-12 shrink-0 items-center  justify-center rounded-full border border-white/30 text-white">
//                                     <Icon
//                                         className="h-5 w-5"
//                                         strokeWidth={2}
//                                         aria-hidden
//                                     />
//                                 </div>
//                             </div>
//                             <div className=" border-b border-neutral-600">
//                                 <h3 className="text-lg font-bold uppercase tracking-tight text-white md:text-2xl">
//                                     {title}
//                                 </h3>
//                                 <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
//                                     {description}
//                                 </p>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             <div className="mt-16 flex justify-center md:mt-20">
//                 <a
//                     href="#"
//                     className="inline-flex items-center justify-center rounded-lg border border-white/40 bg-white/5 px-10 py-3.5 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:bg-white/10 hover:border-white/60"
//                 >
//                     Get started
//                 </a>
//             </div>
//         </section>
//     );
// };

// export default WhyToChooseUs;

"use client";

import React from "react";
import MagicBento from "./MagicBento";

const WhyToChooseUs = () => {
    return (
        <section className="relative z-10 w-full px-6 py-24 md:py-32">
            <div className="absolute top-0 left-0 w-full h-full bg-black/25 z-10 pointer-events-none" />
            <header className="relative z-10 flex flex-col gap-3 mx-auto max-w-[90rem] w-full mb-12 text-center">
                <p className="text-sm md:text-base font-medium uppercase tracking-wider text-neutral-400">
                    30+ companies trust NetPilot
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
                    Why <em>choose</em> NetPilot
                </h2>
            </header>
            <div className="mx-auto max-w-[90rem] w-full flex justify-center">
                <MagicBento
                    textAutoHide={true}
                    enableStars
                    enableSpotlight
                    enableBorderGlow={true}
                    enableTilt={false}
                    enableMagnetism={false}
                    clickEffect
                    spotlightRadius={400}
                    particleCount={12}
                    glowColor="132, 0, 255"
                    disableAnimations={false}
                />
            </div>
        </section>
    );
};

export default WhyToChooseUs;
