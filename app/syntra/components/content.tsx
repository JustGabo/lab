"use client";
import { motion } from "framer-motion";
import React from "react";
import Hero from "./hero";
import HowItWorks from "./how-it-works";

const SyntraContent = () => {
    return (
        <div className="bg-[#17191b] min-h-screen items-center justify-center flex flex-col gap-24">
            <div className="relative h-[150px] w-[150px] rounded-[15px] bg-white">
                <motion.button
                    type="button"
                    whileTap={{
                        x: 1.5,
                        y: 1.5,
                        boxShadow: "0.2em 0.2em 0.3em rgba(0, 0, 0, 0.3)",
                    }}
                    className="absolute inset-0 flex h-[150px] w-[150px] items-center justify-center rounded-[15px] border-none bg-[#F6A04F] text-[100px] text-[#DEDEDE] shadow-[0.5em_0.5em_0.5em_rgba(0,0,0,0.3)]"
                >
                    <motion.span
                        aria-hidden="true"
                        initial={{ width: 0, height: 0 }}
                        animate={{ width: 55, height: 55 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="absolute left-0 top-0 rounded-[15px_0_30px_0] shadow-[0.1em_0.1em_0.2em_rgba(1,1,1,0.8)]"
                        style={{
                            background:
                                "linear-gradient(135deg, #EDE3CF 0%, #EDE3CF 50%, #EEEDDC 54%, #EEEDDC 58%, #D4C5A3 70%, #9C7E54 85%)",
                        }}
                    />
                    <b className="font-extrabold text-black">P</b>
                </motion.button>
            </div>

            {/* <div>
                features
            </div>
            <div className="relative w-full h-full">
                 <div
                    className="w-full h-full top-0 left-0 z-5 absolute pointer-events-none"
                    style={{
                        background: `
        linear-gradient(to right, black 0%, transparent 8%,  transparent 92%, black 100%)
      `,
                    }}
                >
                </div>
                <Hero /> 
            </div> */}
            {/* <HowItWorks /> */}
            {/* <LaserFlowBoxExample/> */}
        </div>
    );
};

export default SyntraContent;
