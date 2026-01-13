import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const CusSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollYProgress = useScroll({
        target: containerRef,
        offset: ["start 50%", "end start"],
    });

    const y = useTransform(scrollYProgress.scrollYProgress, [0, 1], [0, -100]);
    const y2 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [0, -150]);

    return (
        <div className=" min-h-screen w-full  flex flex-col items-center justify-center">
            <div className="h-[200vh] w-full px-5">
                <div className="w-full sticky top-0 h-screen flex items-center justify-center">
                    <p className="text-xl font-bold uppercase">
                        Cus D'Amato
                    </p>
                </div>

                <div className="w-full h-screen sticky top-0 flex  items-center justify-center">
                    <div className="w-[30%] h-[50%] relative">
                        <Image
                            src="/mike/mike-and-cus.jpeg"
                            alt="image"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>

            <div ref={containerRef} className="h-[100vh] w-full flex px-5">
                <div className="w-full  h-screen flex items-center ">
                    <p className="text-lg w-[80%] font-medium uppercase">
                        Cus discovered Tyson when he was a troubled teenager in
                        a juvenile detention center and saw extraordinary talent
                        in him. He took him in, became his trainer, mentor, and,
                        for Tyson,{" "}
                        <span className="font-bold">
                            practically a father figure.
                        </span>
                    </p>
                </div>
                <div className="w-full h-screen relative flex items-center justify-center">
                    <motion.div
                        style={{ y }}
                        className="absolute top-20 left-10 w-[50%] h-[50%]"
                    >
                        <div className="w-full h-full relative">
                            <Image
                                src="/mike/mike-and-cus-2.avif"
                                alt="image"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ y: y2 }}
                        className="absolute bottom-20 right-10 w-[50%] h-[50%]"
                    >
                        <div className="w-full h-full relative">
                            <Image
                                src="/mike/mike-and-cus-2.jpeg"
                                alt="image"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="h-[200vh] w-full px-5">
                <div className="w-full  h-screen sticky top-0 flex items-center justify-center">
                    <div className="w-[50%] mr-auto">
                        <p className="text-lg font-medium uppercase">
                            D’Amato not only taught him technique —{" "}
                            <span className="font-bold">
                                including the famous “peek-a-boo” defense—but
                                also discipline
                            </span>, emotional control, and confidence. Cus
                            firmly believed that Tyson would be a world champion
                            and constantly reminded him of this.
                        </p>
                    </div>
                </div>
                <div className="w-full h-screen sticky top-0 flex items-center justify-center">
                    <div className="w-[50%] h-full flex items-center justify-center ml-auto">
                        <div className="w-[50%] h-[50%] relative">
                            <video
                                src="/mike/mike-training.mp4"
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full grayscale-100 object-cover"
                            >
                            </video>
                        </div>
                    </div>
                </div>
            </div>
            <div className="px-5 flex flex-col gap-2 pt-28 pb-10">
                <p className="text-xs text-neutral-800 font-bold uppercase">
                    Mike loss
                </p>
                <div className="w-full py-14 pb-3 border-t flex flex-col gap-3 text-neutral-800 font-medium border-neutral-900">
                    <p className="w-[60%] text-sm font-medium uppercase">
                        Sadly, Cus died in 1985, a year before Tyson became
                        world champion. Tyson has always said that was the worst
                        blow of his life, and that when he won the title he
                        thought,{" "}
                        <span className="font-bold">
                            "I wish Cus was here to see it."
                        </span>
                    </p>
                </div>
            </div>
            <div className="w-full h-[90vh] bg-black relative">
                <video
                    src="/mike/mike-and-cus-eating.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full grayscale-100 object-cover"
                >
                </video>
            </div>

            <div className="px-5 flex flex-col gap-2 pt-28">
                <p className="text-xs text-neutral-800 font-bold uppercase">
                    Thanks
                </p>
                <div className="w-full py-14 pb-3 border-t flex flex-col gap-3 text-neutral-800 font-medium border-neutral-900">
                    <p className="w-[60%] text-2xl font-bold uppercase">
                        <span>
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                        </span>
                        “The hero and the coward both feel the same thing, but
                        the hero uses his fear, projects it onto his opponent,
                        while the coward runs.”
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CusSection;
