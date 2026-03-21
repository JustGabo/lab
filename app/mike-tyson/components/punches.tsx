import React, { useEffect, useRef, useState } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const Punches = () => {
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
            className=" text-neutral-500 px-5 relative flex flex-col gap-10 bg-white w-full"
        >
            <div className="px-5 flex flex-col gap-2 pt-5">
                <p className="text-xs text-neutral-800 font-bold uppercase">
                    10 punches
                </p>
                <div className="w-full pt-14 pb-3 border-t flex flex-col gap-3 text-neutral-800 font-medium border-neutral-900">
                    <p className="w-[60%] text-2xl font-bold uppercase">
                        <span>
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        </span>
                        According to the report,only 10 punches were thrown
                        during the entire fight: 8 from Tyson and 2 from Spinks,
                        which reinforces how devastating the knockout was.
                    </p>
                </div>
            </div>

            <div>
                <div className="w-full relative z-10 h-[100vh]">
                    <video
                        src="/mike/mike-sprinks.mp4"
                        autoPlay
                        muted
                        loop
                        className="object-cover z-0 grayscale-100 w-full h-full"
                    >
                    </video>
                </div>
            </div>

            <div className="flex flex-col gap-2 py-5 ">
                <p className="text-xs text-neutral-800 font-bold uppercase">
                    91 seconds
                </p>
                <div className="w-full pt-14 border-t flex flex-col gap-3 text-neutral-800 font-medium border-neutral-900">
                    <p className="w-[55%]">
                        In 1988, Tyson defeated Michael Spinks in just 91
                        seconds, in one of the most anticipated fights of the
                        decade. Spinks was undefeated and the lineal champion,
                        so many thought he would be the first opponent capable
                        of halting Tyson's rise.
                    </p>
                </div>
            </div>

            <div className="w-full h-[110vh] z-5 top-0 mb-5 flex-col  flex ">
                <div className="h-[100vh] w-full relative flex items-center justify-center">
                    <motion.div className="absolute w-[40%] h-full top-0 left-0 ">
                        <div className="w-full h-full relative">
                            <Image
                                src="/mike/mike-michael.jpg"
                                alt="image"
                                fill
                                className="object-cover z-0 grayscale-100"
                            />
                        </div>
                    </motion.div>
                    <div className="w-[20%] h-full bg-white" />
                    <motion.div className="absolute w-[40%] h-full top-0 right-0 ">
                        <div className="w-full h-full relative">
                            <Image
                                src="/mike/mike-michael2.png"
                                alt="image"
                                fill
                                className="object-cover z-0 grayscale-100"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ y: y }}
                        className="absolute pt-28 bg-white flex-col gap-24 -bottom-[65vh] left-0 w-full h-[35vh] flex items-center "
                    >
                        <div className="flex flex-col gap-2 py-5 ">
                            <p className="text-xs text-neutral-800 font-bold uppercase">
                                91 seconds
                            </p>
                            <div className="w-full pt-14 border-t flex flex-col gap-3 text-neutral-800 font-medium border-neutral-900">
                                <p className="w-[45%] ml-auto">
                                    Tyson retained his undisputed
                                    heavyweight titles by knocking him out in
                                    the first round, consolidating his dominance
                                    and earning about 22 million dollars for the
                                    event, which pitted two undefeated fighters
                                    against each other in a bout that lasted
                                    just a minute and a half.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Punches;
