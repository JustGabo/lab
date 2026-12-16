"use client";
import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TimePage = () => {
    const container = useRef(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"],
    });

    // const scrollProgress = useTransform(scrollYProgress, [0, 1], [0, 5])
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
    const translateX = useTransform(scrollYProgress, [0, 0.3], [50, 0]);
    const background = useTransform(
        scrollYProgress,
        [0.48, 0.5],
        ["#000000", "#d4d4d4"],
    );

    return (
        <motion.div
            ref={container}
            style={{ background }}
            className="h-[500vh] relative"
        >
            <div className="flex sticky w-full h-screen px-20 items-center top-0">
                <div className={`h-fit w-fit flex items-center`}>
                    <div className="h-[70vh] aspect-square rounded-full relative border flex justify-center items-center  border-neutral-400">
                        {/* <div className="w-1 h-1 rounded-full bg-neutral-500" /> */}
                        {Array.from({ length: 12 }).map((_, i) => {
                            const isMain = i % 3 === 0;

                            return (
                                <div
                                    key={i}
                                    className="absolute w-full h-full flex justify-center"
                                    style={{
                                        transform: `rotate(${i * 30}deg)`,
                                    }}
                                >
                                    <div
                                        className={` mt-2 ${
                                            isMain
                                                ? "h-6 w-[3px] bg-neutral-500"
                                                : "h-3 w-[2px] bg-neutral-400"
                                        }`}
                                    />
                                </div>
                            );
                        })}
                    </div>

                    <div className="h-[70vh] absolute aspect-square rounded-full border flex justify-center items-center  border-neutral-400">
                        <div className=" w-full h-1 relative flex justify-center items-end">
                            <motion.div
                                style={{
                                    transformOrigin: "bottom center",
                                    rotate,
                                }}
                                className="w-[3px] h-[15vh] bg-neutral-500 rounded-sm"
                            />
                        </div>
                    </div>
                </div>

                <div className=" flex h-screen text-center px-20 absolute top-0 items-center justify-end">
                <p className="w-[45%]">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quia itaque amet omnis commodi fugiat aperiam sunt esse
                    consequatur, doloribus vitae?
                </p>
            </div>
            </div>

            

            {/* <div ref={scrollReference} className="h-[300vh] w-full" /> */}
        </motion.div>
    );
};

export default TimePage;
