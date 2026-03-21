"use client"
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const Mockup = () => {
    const [bathroomHover, setBathroomHover] = useState(false);
    const [bedroomHover, setBedroomHover] = useState(false);
    const [livingRoomHover, setLivingRoomHover] = useState(false);
    const [kitchenHover, setKitchenHover] = useState(false);

    return (
        <div className="w-full relative h-screen flex items-center justify-center">
            <div className="w-full h-full z-50 flex items-center justify-center absolute top-0 left-0">
                <div className="w-[50%] relative h-full">
                    <div className="w-[100px] h-[100px] flex justify-end absolute top-5 left-1/10">
                        {/* <div className="w-[10px] h-[10px] absolute -left-1 -top-2 rounded-full bg-white" /> */}
                        <div
                            className={`h-[115px] overflow-hidden relative transition-all duration-300  w-[1px] bg-transparent -rotate-[60deg]`}
                        >
                            <div
                                className={`h-[115px] absolute  transition-all duration-300 w-[1px] bg-white ${
                                    bathroomHover
                                        ? "bottom-0"
                                        : "-bottom-[115px]"
                                } `}
                            />
                        </div>
                        <div
                            onMouseEnter={() => setBathroomHover(true)}
                            onMouseLeave={() => setBathroomHover(false)}
                            className="w-[12px] cursor-pointer h-[12px] group absolute -right-[60px] bottom-1.5 rounded-full bg-white"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -left-1.5 -bottom-[5px] w-6 h-6 bg-white/50 rounded-full"
                            />
                        </div>
                        <Link
                            href="/shelter/collection/bathroom"
                            className={`absolute -left-12 top-3 text-white text-lg font-semibold transition-all duration-200 ${bathroomHover ? "delay-[300ms] opacity-100" : "opacity-0"}`}
                        >
                            Bathroom
                        </Link>
                    </div>

                    <div className="w-[100px] h-[100px] flex justify-end absolute top-1/3 -left-20">
                        <div
                            className={`h-[95px] overflow-hidden relative -left-[94px] -top-[11px] transition-all duration-300  w-[3px] bg-transparent -rotate-[93deg]`}
                        >
                            <div
                                className={`h-[115px] absolute  transition-all duration-300 w-[1px] bg-white ${
                                    bedroomHover
                                        ? "bottom-0 delay-[180ms]"
                                        : "-bottom-[115px] "
                                } `}
                            />
                        </div>
                        <div
                            className={`h-[105px] overflow-hidden relative transition-all duration-300  w-[3px] bg-transparent -rotate-[70deg]`}
                        >
                            <div
                                className={`h-[115px] absolute  transition-all duration-300 w-[1px] bg-white ${
                                    bedroomHover
                                        ? "bottom-0 "
                                        : "-bottom-[115px] delay-[250ms]"
                                } `}
                            />
                        </div>

                        <div
                            onMouseEnter={() => setBedroomHover(true)}
                            onMouseLeave={() => setBedroomHover(false)}
                            className="w-[12px] cursor-pointer h-[12px] group absolute -right-[57px] bottom-[22.5px] rounded-full bg-white"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -left-1.5 -bottom-[5px] w-6 h-6 bg-white/50 rounded-full"
                            />
                        </div>
                        <Link
                            href="/shelter/collection/bedroom"
                            className={`absolute -left-34 top-6 text-white text-lg font-semibold transition-all duration-200 ${bedroomHover ? "delay-[500ms] opacity-100" : "opacity-0"}`}
                        >
                            Bedroom
                        </Link>
                    </div>

                    <div className="w-[100px] h-[100px] flex justify-end absolute top-40 right-2/5">
                        <div
                            className={`h-[95px] overflow-hidden relative -right-[218.5px] -top-[73.3px] transition-all duration-300  w-[1px] bg-transparent rotate-[93deg]`}
                        >
                            <div
                                className={`h-[115px] absolute  transition-all duration-300 w-[1px] bg-white ${
                                    kitchenHover
                                        ? "bottom-0 delay-[180ms]"
                                        : "-bottom-[115px] "
                                } `}
                            />
                        </div>
                        <div
                            className={`h-[150px] overflow-hidden relative transition-all -right-[112px] bottom-[55px] duration-300  w-[1px] bg-transparent rotate-[50deg]`}
                        >
                            <div
                                className={`h-[160px] absolute  transition-all duration-300 w-[1px] bg-white ${
                                    kitchenHover
                                        ? "bottom-0 "
                                        : "-bottom-[160px] delay-[250ms]"
                                } `}
                            />
                        </div>

                        <div
                            onMouseEnter={() => setKitchenHover(true)}
                            onMouseLeave={() => setKitchenHover(false)}
                            className="w-[12px] cursor-pointer h-[12px] group absolute -right-[57px] bottom-[22.5px] rounded-full bg-white"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -left-1.5 -bottom-[5px] w-6 h-6 bg-white/50 rounded-full"
                            />
                        </div>
                        <Link
                            href="/shelter/collection/kitchen"
                            className={`absolute -right-[340px] -top-9 text-white text-lg font-semibold transition-all duration-200 ${kitchenHover ? "delay-[500ms] opacity-100" : "opacity-0"}`}
                        >
                            Kitchen
                        </Link>
                    </div>

                    <div className="w-[100px] h-[100px] flex justify-end absolute bottom-44 left-2/6">
                        {/* <div
                            className={`h-[95px] overflow-hidden relative -left-[94px] -top-[11px] transition-all duration-300  w-[3px] bg-white -rotate-[93deg]`}
                        >
                            <div
                                className={`h-[115px] absolute  transition-all duration-300 w-[1px] bg-white ${
                                    livingRoomHover
                                        ? "bottom-0 delay-[180ms]"
                                        : "-bottom-[115px] "
                                } `}
                            />
                        </div> */}
                        <div
                            className={`h-[200px] overflow-hidden relative transition-all duration-300 top-5 right-8 w-[3px] bg-transparent -rotate-[120deg]`}
                        >
                            <div
                                className={`h-[200px] absolute  transition-all duration-300 w-[1px] bg-white ${
                                    livingRoomHover
                                        ? "bottom-0 "
                                        : "-bottom-[200px] "
                                } `}
                            />
                        </div>

                        <div
                            onMouseEnter={() => setLivingRoomHover(true)}
                            onMouseLeave={() => setLivingRoomHover(false)}
                            className="w-[12px] cursor-pointer h-[12px] group absolute -right-[57px] bottom-[22.5px] rounded-full bg-white"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.5, 0, 0.5],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -left-1.5 -bottom-[5px] w-6 h-6 bg-white/50 rounded-full"
                            />
                        </div>
                        <Link
                            href="/shelter/collection/living-room"
                            className={`absolute -left-36 -bottom-22 text-white text-lg font-semibold transition-all duration-200 ${livingRoomHover ? "delay-[500ms] opacity-100" : "opacity-0"}`}
                        >
                            Living Room
                        </Link>
                    </div>
                </div>
            </div>
            <div className="w-full h-full relative">
                <Image
                    // style={{
                    //     filter: "sepia(30%) hue-rotate(15deg) saturate(1.1)",
                    // }}
                    src="/shelter/mockup3.png"
                    alt="Shelter Interior"
                    fill
                    className="object-cover filter-orange"
                />
            </div>
        </div>
    );
};

export default Mockup;
