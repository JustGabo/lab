import React, { useEffect, useRef, useState } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const Second = () => {
    const container = useRef(null);
    const [windowWidth, setWindowWidth] = useState(0);

    useEffect(() => { 
        const updateWidth = () => {
            setWindowWidth(window.innerWidth);
        };
        updateWidth();
        window.addEventListener("resize", updateWidth);
        return () => window.removeEventListener("resize", updateWidth);
    }, []);

    const scrollYProgress = useScroll({
        target: container,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress.scrollYProgress, [0, 1], [0, -400]);

    return (
        <div
            ref={container}
            className=" text-neutral-500  relative flex flex-col bg-white w-full"
        >
            <div className="px-5 flex flex-col gap-2 py-5 ">
                <p className="text-xs text-neutral-800 font-bold uppercase">
                    First Record
                </p>
                <div className="w-full py-14 border-t flex flex-col gap-3 text-neutral-800 font-medium border-neutral-900">
                    <p className="w-[55%]">
                        Mike Tyson became the youngest heavyweight champion in
                        history on November 22, 1986, at just 20 years and 145
                        days old. He won the WBC title by defeating reigning
                        champion Trevor Berbick by technical knockout in the
                        second round of a fight held in Las Vegas.
                    </p>

                    <p className="w-[55%]">
                        This victory marked the beginning of his dominance in
                        the heavyweight division: in the following months, he
                        also unified the WBA and IBF titles, becoming the
                        undisputed heavyweight champion. His record as the
                        youngest champion still stands today.
                    </p>
                </div>
            </div>

            <div className="w-full h-[210vh] z-5 px-5 top-0   flex ">
                <div className="h-[100vh] w-full relative flex items-center justify-center">
                    <motion.div
                     className="absolute w-[40%] h-full top-0 left-0 ">
                        <div className="w-full h-full relative">
                            <Image
                                src="/mike/mike-champion.png"
                                alt="image"
                                fill
                                className="object-cover z-0 grayscale-100"
                            />
                        </div>
                    </motion.div>
                    <div className="w-[20%] h-full bg-white" />
                    <motion.div
                     className="absolute w-[40%] h-full top-0 right-0 ">
                        <div className="w-full h-full relative">
                            <Image
                                src="/mike/mike-champion2.png"
                                alt="image"
                                fill
                                className="object-cover z-0 grayscale-100"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ y: y }}
                        className="absolute pt-28 bg-white flex-col gap-24 -bottom-[130vh] left-0 w-full h-[130vh] flex items-center "
                    >
                        <div className="w-[40%] ml-auto flex flex-col gap-3">
                            <p className="text-neutral-800 font-medium">
                                After the final blow,{" "}
                                <span className="font-bold">
                                    Berbick tried to get up twice, but his legs
                                    wouldn't respond and he fell repeatedly
                                </span>, making the scene very memorable in
                                boxing history.
                            </p>
                            <p className="text-neutral-800 font-medium">
                                Berbick was the favorite… in theory: he had more
                                experience, he was the champion and had just
                                defeated Muhammad Ali in his last professional
                                fight, but Tyson was seen as the unstoppable
                                force of the moment.
                            </p>
                        </div>

                        <div className="w-full relative z-10 h-[100vh]">
                            <video
                                src="/mike/mike-win.mp4"
                                autoPlay
                                muted
                                loop
                                className="object-cover z-0 grayscale-100 w-full h-full"
                            >
                            </video>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Second;
