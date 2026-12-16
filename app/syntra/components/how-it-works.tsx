import { motion } from "framer-motion";
import { Copy, MousePointer2, MousePointerClick } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const HowItWorks = () => {
    const [clicked, setClicked] = useState(false);
    const [showImage, setShowImage] = useState(false)
    const [hoverButton, setHoverButton] = useState(false)
    const [finishedFirstAnimation, setFinishedFirstAnimation] = useState(false);

    useEffect(() => {
        // const timeout = setTimeout(() => {
        //     setClicked(false);
        // }, 175);

        // const id = setInterval(() => {
        //     setClicked(false)
        // }, 3000);

        const interval = setInterval(() => {
            setClicked(true);
            setShowImage(true)
            setTimeout(() => setClicked(false), 150);
        }, 3500);

        return () => {
            clearInterval(interval);
            // clearTimeout(timeout)
        };
    }, [clicked]);

    useEffect(()=>{
        const disappearingImage = setTimeout(() => {
            setShowImage(false)
        }, 1300);

        return () => clearTimeout(disappearingImage)
    },[showImage])

    useEffect(()=>{
        const id = setTimeout(() => {
            setClicked(true)
            setShowImage(true)
            setHoverButton(true)
            setTimeout(() => setClicked(false), 150);
        }, 2000);

        return () => clearTimeout(id)
    },[])

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         setClicked(true);
    //         setTimeout(() => setClicked(false), 150);
    //     }, 1500);

    //     return () => clearInterval(interval);
    // }, []);

    return (
        <div className="w-full flex flex-col gap-24 max-w-7xl px-6 text-neutral-400 mx-auto text-center">
            <section className="flex flex-col gap-5">
                <h2 className="text-5xl text-white font-">How it works</h2>
                <p>Extract all the design tokens from your assets in 3 steps</p>
            </section>

            {/* steps */}
            <section className="grid grid-cols-3">
                <article className="w-full h-[75vh] flex flex-col gap-7 px-3 text-left py-3 ">
                    <div className="px-3 flex flex-col gap-5 h-[30%]">
                        <code className="mr-auto text-neutral-700 font-mono">
                            <pre>01</pre>
                         </code>

                        <p className="text-xl font-light text-white">
                            Drop your designs
                        </p>
                        <p className="text-sm text-neutral-400 font-">
                            Drag screenshots, images, or videos onto the canvas.
                            Arrange them on an infinite canvas with pan and
                            zoom.
                        </p>
                    </div>

                    <div className="w-full h-[50%] bg-[#191715] relative flex items-center justify-center">
                        <motion.div
                            className="absolute top-0 z-20 left-0 opacity-0 will-change-transform"
                            initial={{ x: 0, y: 0, opacity: 0 }}
                            animate={{
                                opacity: 1,
                                x: [0, 110, 100, 115, 80, 53],
                                y: [0, 90, 100, 50, 40, 35],
                            }}
                            transition={{
                                duration: 2,
                                ease: [0.15, 2.1, 0.45, 0.8],
                                repeat: 5,
                                repeatType: "loop",
                                repeatDelay: 1.5,
                                // repeat: Infinity,
                                // repeatDelay: 0.3
                            }}
                            // onAnimationComplete={() => setClicked(true)}
                        >
                            {clicked
                                ? (
                                    <motion.div layoutId="cursor">
                                        <MousePointerClick className="w-[16.5px] h-[16.5px]" />
                                    </motion.div>
                                )
                                : (
                                    <motion.div layoutId="cursor">
                                        <MousePointer2 className="w-[16px] h-[16px]" />
                                    </motion.div>
                                )}
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: showImage ? 1 : 0 }}
                            transition={{
                                // delay: 2.2,
                                duration: 0.2,
                                ease: "easeInOut",
                            }}
                            className="w-[70%] h-[60%] z-10 bg-[#272523] relative"
                        >
                            <Image
                                src={"/peel/demoImage.png"}
                                alt="Demo Image"
                                className="object-cover"
                                fill
                            />
                        </motion.div>
                    </div>
                </article>
                <article className="w-full h-[75vh] flex flex-col gap-7 px-3 text-left py-3 border-x-[1px] border-neutral-800/75">
                    <div className="px-3 flex flex-col gap-5 h-[30%]">
                        <code className="mr-auto text-neutral-700 font-mono">
                            <pre>02</pre>
                        </code>

                        <p className="text-xl font-light text-white">
                            Peel design tokens
                        </p>
                        <p className="text-sm text-neutral-400 font-">
                            AI extracts every color with semantic roles —
                            primary, background, accent — weighted by visual
                            prominence.

                            {
                                /* Select items and click Peel. AI extracts colors,
                            typography, spacing, and layout details. */
                            }
                        </p>
                    </div>
                    <div className="w-full h-[50%] bg-[#191715] relative flex items-center justify-center">
                        <motion.div
                            className="absolute top-0 z-20 left-0 will-change-transform"
                            initial={{ x: 0, y: 0, opacity: 0 }}
                            animate={{
                                opacity: 1,
                                x: [0, 110, 100, 115, 125,200],
                                y: [0, 90, 100, 95, 120, 135],
                            }}
                            transition={{
                                duration: 2,
                                ease: [0.15, 2.1, 0.45, 0.8],
                                repeat: 5,
                                repeatType: "loop",
                                repeatDelay: 1.5,
                                // repeat: Infinity,
                                // repeatDelay: 0.3
                            }}
                            // onAnimationComplete={() => setClicked(true)}
                            // transition={{ duration: 2, ease: "easeOut" }}
                        >
                            {clicked
                                ? (
                                    <motion.div layoutId="cursor2">
                                        <MousePointerClick className="w-[16.5px] h-[16.5px]" />
                                    </motion.div>
                                )
                                : (
                                    <motion.div layoutId="cursor2">
                                        <MousePointer2 className="w-[16px] h-[16px]" />
                                    </motion.div>
                                )}
                        </motion.div> 

                        {
                            /* <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                                delay: 1.7,
                                duration: 0.2,
                                ease: "easeInOut",
                            }}
                            className="w-[50%] h-[60%] z-10 bg-[#272523] relative"
                        >
                            <Image
                                src={"/peel/demoImage.png"}
                                alt="Demo Image"
                                className="object-cover"
                                fill
                            />
                        </motion.div> */
                        }

                        <motion.div
                            initial={{ scale: 1 }}
                            animate={{backgroundColor: clicked ? "#da641a" : "#fe8134"}}
                            
                            // transition={{
                            //     duration: 4,
                            //     ease: [0.15, 2.1, 0.45, 0.8],
                            // }}
                            transition={{
                                duration: 0.5,
                                ease: [0.15, 2.1, 0.45, 0.8],
                                // repeat: 5,
                                // repeatType: "loop",
                                // repeatDelay: 2.2,
                                // repeat: Infinity,
                                // repeatDelay: 0.3
                            }}
                            className="w-[15%] h-[10%] rounded flex items-center justify-center text-black"
                        >
                            <span className="text-[8px] font-medium">Peel</span>
                        </motion.div>
                    </div>
                </article>
                <article className="w-full h-[75vh] flex flex-col gap-7 px-3 text-left py-3">
                    <div className="px-3 flex flex-col gap-5 h-[30%]">
                        <code className="mr-auto text-neutral-700 font-mono">
                            <pre>03</pre>
                        </code>

                        <p className="text-xl font-light text-white">
                            Copy to your codebase
                        </p>
                        <p className="text-sm text-neutral-400 font-">
                            {
                                /* Export design tokens as CSS variables, Tailwind
                            config, or a structured prompt ready for any AI
                            coding tool. */
                            }

                            Copy the full design system as CSS tokens, or get a
                            detailed replication prompt for any AI coding
                            assistant.
                        </p>
                    </div>
                    <div className="w-full h-[50%] bg-[#191715] relative flex items-center justify-center">
                        <motion.div
                            className="absolute top-0 z-20 left-0 will-change-transform"
                            initial={{ x: 0, y: 0 }}
                            animate={{
                                x: [0, 110, 100, 115, 80, 85],
                                y: [0, 90, 100, 50, 40, 35],
                            }}
                            transition={{
                                duration: 1.5,
                                ease: [0.15, 2.1, 0.45, 0.8],
                            }}
                            // onAnimationComplete={() => setClicked(true)}
                            // transition={{ duration: 2, ease: "easeOut" }}
                        >
                            {clicked
                                ? (
                                    <motion.div layoutId="cursor3">
                                        <MousePointerClick className="w-[16.5px] h-[16.5px]" />
                                    </motion.div>
                                )
                                : (
                                    <motion.div layoutId="cursor3">
                                        <MousePointer2 className="w-[16px] h-[16px]" />
                                    </motion.div>
                                )}
                        </motion.div>

                        {
                            /* <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                                delay: 1.7,
                                duration: 0.2,
                                ease: "easeInOut",
                            }}
                            className="w-[50%] h-[60%] z-10 bg-[#272523] relative"
                        >
                            <Image
                                src={"/peel/demoImage.png"}
                                alt="Demo Image"
                                className="object-cover"
                                fill
                            />
                        </motion.div> */
                        }

                        <motion.div
                            initial={{ scale: 1 }}
                            animate={{ scale: [1.5, 1] }}
                            transition={{
                                duration: 4,
                                ease: [0.15, 2.1, 0.45, 0.8],
                            }}
                            className="w-[35%] h-[90%]  flex items-center justify-center text-black"
                        >
                            <DesignPanel />
                        </motion.div>
                    </div>
                </article>
            </section>
        </div>
    );
};

export default HowItWorks;

const badgeStyles = {
    default: "bg-neutral-800 text-neutral-300",
    primary: "bg-orange-500 text-white",
} as const;

type BadgeColor = keyof typeof badgeStyles;

const Badge = ({ children, color = "default" }: { children: React.ReactNode; color?: BadgeColor }) => {
    const styles = badgeStyles;

    return (
        <span className={`px-2 py-[2.5px] rounded text-[6px] ${styles[color]}`}>
            {children}
        </span>
    );
};

const Section = ({ title, children }: any) => {
    return (
        <div className="bg-[#111] border border-neutral-700 rounded-sm flex flex-col">
            <div className="flex items-center justify-between border-b px-2 py-2  border-neutral-800">
                <p className="text-[6px] tracking-widest text-neutral-500">
                    {title}
                </p>
                <Copy className="w-1.5 h-1.5 text-neutral-500" />
            </div>
            <div className="px-2 py-2 ">
                {children}
            </div>
        </div>
    );
};

function DesignPanel() {
    return (
        <div className="w-full bg-[#0a0a0a p- rounded text-[6px] text-neutral-300 flex flex-col gap-1.5">
            {/* Top buttons */}
            <div className="flex gap-2">
                <button className="flex-1 bg-neutral-900 border border-neutral-800 rounded px-1 py-1.5 text-[6px]">
                    Design system
                </button>
                <button className="flex-1 bg-neutral-900 border border-neutral-800 rounded px-1 py-1.5 text-[6px]">
                    Replicate design
                </button>
            </div>

            {/* COLORS */}
            <Section title="COLORS">
                <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded bg-black border border-neutral-700" />
                        <p className="text-[7px] text-neutral-400">#000000</p>
                        <Badge>background</Badge>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded bg-white border border-neutral-700" />
                        <p className="text-[7px] text-neutral-400">#ffffff</p>
                        <Badge>foreground</Badge>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded bg-orange-500" />
                        <p className="text-[7px] text-neutral-400">#ff5a00</p>
                        <Badge color="primary">primary</Badge>
                    </div>
                </div>
            </Section>

            {/* TYPOGRAPHY */}
            <Section title="TYPOGRAPHY">
                <div className="flex flex-col gap-1.5">
                    <p className="text-white">Inter</p>
                    <div className="text-[7px] text-neutral-500 flex gap-1">
                        <span>body</span>
                        <span>400</span>
                        <span>·</span>
                        <span>14px</span>
                    </div>
                    <div className="text-[7px] text-neutral-500 flex gap-1">
                        <span>heading</span>
                        <span>600</span>
                        <span>·</span>
                        <span>28px</span>
                    </div>
                </div>
            </Section>

            {/* HERO SECTION */}
            <Section title="HERO SECTION">
                <div className="flex flex-col gap-2 text-[6px]">
                    <div className="flex gap-1 items-center">
                        <span>Background</span>
                        <Badge>background</Badge>
                    </div>

                    <div className="flex gap-1 items-center">
                        <span>CTA Color</span>
                        <Badge color="primary">primary</Badge>
                    </div>

                    <div className="flex gap-1 items-center">
                        <span>Border Radius</span>
                        <Badge>border-radius</Badge>
                    </div>

                    <span className="text-[7px] text-neutral-500">8px</span>
                </div>
            </Section>
        </div>
    );
}
