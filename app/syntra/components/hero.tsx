import React from "react";
import { SyntraNavbar } from "./navbar";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LaserFlow from "./light";
import LaserAndDemo from "./laser-and-demo";

const Hero = () => {
    return (
        <div className="bg-[#E8E8E8 bg-[#08090A] overflow-hidden text-neutral-300 h-[170vh] border-b border-neutral-800/50 relative">
            <SyntraNavbar />
            
            {
                /* <div className="relative isolate px-6 lg:px-8">
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
                >

                </div>
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="hidden sm:mb-8 sm:flex sm:justify-center">
                        <div className="relative rounded-full px-3 py-1 text-sm/6 text-gray-400 ring-1 ring-white/10 hover:ring-white/20">
                            // Announcing our next round of funding.{" "}
                            <a
                                href="#"
                                className="font-semibold text-indigo-400"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0"
                                >
                                </span>Read more{" "}
                                <span aria-hidden="true">&rarr;</span>
                            </a>
                        </div>
                    </div>
                    <div className="text-center">
                        <h1 className="text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
                            Data to enrich your online business
                        </h1>
                        <p className="mt-8 text-lg font-medium text-pretty text-gray-400 sm:text-xl/8">
                            Syntra is the ultimate coding AI website template
                            built for developers, startups, and tech innovators.
                            Design, manage, and scale your coding projects
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <a
                                href="#"
                                className="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                            >
                                Get started
                            </a>
                            <a
                                href="#"
                                className="text-sm/6 font-semibold text-white"
                            >
                                Learn more <span aria-hidden="true">→</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div> */
            }
            <section className="px-14 pb-10 max-w-7xl mx-auto relative">
                <div className="max-w-6xl absolute z-10  pt-[40vh] text-left mx-auto">
                    <Link
                        href="#"
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neutral-700 bg-neutral-900 text-[13px] text-muted-foreground hover:bg-neutral-950 transition-colors mb-8 tracking-[-0.01em]"
                    >
                        <span className="text-muted-foreground font-mediu">
                            Focus-first workflow
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <h1 className="text-[3rem] md:text-[4rem] lg:text-[3.8rem] font-semibold leading-none tracking-[-0.022em] text-white mb-6 text-balance">
                        {/* Move faster. */}
                        {/* The flow management */}
                        Where ideas turn
                        <br className="hidden sm:block" />
                        into real products

                        {/* system for modern teams */}
                    </h1>

                    <p className="text-[1.0625rem] md:text-[1.10rem] text-neutral-500 leading-[1.6] tracking-[-0.012em] mb-10">
                        {
                            /* Fluxia keeps your team aligned, focused, and moving —
                        without friction. */
                        }

                        Peel helps your team design, build, and ship faster —
                        with clarity at every step.
                    </p>

                    {
                        /* <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            // size="lg"
            className="h-11 px-6 rounded-full bg-foreground text-background hover:bg-foreground/90 text-[15px] font-medium tracking-[-0.011em]"
          >
            Get started
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
          <button
            // variant="outline"
            // size="lg"
            className="h-11 px-6 rounded-full border-border text-foreground hover:bg-secondary hover:text-neutral-500 text-[15px] font-medium tracking-[-0.011em]"
          >
            Join the waitlist
          </button>
        </div> */
                    }
                </div>
                <LaserAndDemo />
            </section>
            {
                /* <div className='h-[50vh] relative '>
            <div className='absolute top-0 left-0 w-full h-full bg-black/25 z-10'/>
            <Image className='object-cover' src='/syntra/syntraHero.png' alt='hero-image' fill/>
        </div> */
            }
        </div>
    );
};

export default Hero;

// import Link from "next/link";
// import { ArrowRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import ShinyText from "../ui/shiny-text";

// export function Hero() {
//   return (
//     <section className="pt-[140px] pb-16 px-6">
//       <div className="max-w-6xl  mx-auto text-center">
//         <Link
//           href="#"
//           className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-secondary/50 text-[13px] text-muted-foreground hover:bg-secondary transition-colors mb-8 tracking-[-0.01em]"
//         >
//           <span className="text-muted-foreground font-mediu">
//             Focus-first workflow
//           </span>

//           <ShinyText
//             text="Fluxia.app"
//             speed={2}
//             delay={0}
//             color="#777"
//             shineColor="#4755d3"
//             spread={120}
//             direction="left"
//             yoyo={false}
//             pauseOnHover={false}
//             disabled={false}
//             />

//           {/* <span className="text-muted-foreground"></span> */}
//           <ArrowRight className="w-3.5 h-3.5" />
//         </Link>

//         <h1 className="text-[3rem] md:text-[4rem] lg:text-[4.5rem] font-semibold leading-none tracking-[-0.022em] text-foreground mb-6 text-balance">
//           {/* Move faster. */}
//           The flow management
//           <br className="hidden sm:block" />
//           {/* Stay in flow. */}
//           system for modern teams
//         </h1>

//         <p className="text-[1.0625rem] md:text-[1.10rem] text-muted-foreground leading-[1.6] tracking-[-0.012em] max-w-[600px] mx-auto mb-10">
//           Fluxia keeps your team aligned, focused, and moving — without
//           friction.
//         </p>

//         <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
//           <Button
//             size="lg"
//             className="h-11 px-6 rounded-full bg-foreground text-background hover:bg-foreground/90 text-[15px] font-medium tracking-[-0.011em]"
//           >
//             Get started
//             <ArrowRight className="w-4 h-4 ml-1" />
//           </Button>
//           <Button
//             variant="outline"
//             size="lg"
//             className="h-11 px-6 rounded-full border-border text-foreground hover:bg-secondary hover:text-neutral-500 text-[15px] font-medium tracking-[-0.011em]"
//           >
//             Join the waitlist
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// }
