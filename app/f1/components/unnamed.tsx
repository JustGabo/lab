import React from "react";
import Paralelogram from "./paralelogram";

const Unnamed = () => {
    return (
        <section className="w-full flex flex-col justify-between h-screen bg-white relative overflow-hidden md:px-10">
            {/* Placeholder for your background SVGs — position absolute as needed */}
            <div
                className="absolute -left-[20vw] w-[60vw] h-[50vh] bg-gray-200/50 pointer-events-none"
                aria-hidden
                style={{ clipPath: "polygon(50% 0, 100% 0, 55% 100%, 0 100%)" }}
            />

            <div className="w-[50vw] h-[80vh] absolute bottom-0 right-0 ">
                <Paralelogram className="absolute bottom-[5vh] -right-[10vw]" />
            </div>
{/* 
            <div className="w-full h-full absolute top-0 left-0">
                <div className="w-[55vw] h-[45vh] absolute top-[20vh] left-0 ">
                    <Paralelogram className="absolute bottom-[15vh] -right-[35vw]" />
                </div>
                <div className="w-[55vw] h-[45vh] absolute top-[20vh] left-0 ">
                    <Paralelogram className="absolute bottom-[15vh] -right-[15vw]" />
                </div>
            </div> */}

            <div>
                <div className="relative z-10 flex flex-col h-full  py-16 md:py-24">
                    {/* Top-left text block */}
                    <div className="max-w-xl">
                        <p className="text-black text-base md:text-lg leading-relaxed text-left">
                            The Formula 1 visual language is more than
                            decoration — it&apos;s a bold expression of the
                            sport&apos;s core values: speed, intensity, and
                            precision. Every line and shape carries the energy
                            of the grid.
                        </p>
                    </div>

                    {/* Spacer so second block sits lower-left */}
                    <div className="flex-1 min-h-[20vh]" />

                    {/* Bottom-left text block */}
                    <div className="max-w-xl">
                        <p className="text-black text-base md:text-lg leading-relaxed text-left">
                            These visual elements draw from racing lines,
                            aerodynamic flow, and the dynamic energy of cars at
                            the limit — reflecting movement, direction, and
                            urgency on every straight and through every corner.
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer strip — line + corner labels */}
            <div className="py-5 border-t border-gray-300">
                <div className="flex justify-between items-end w-full">
                    <span className="text-xs font-medium tracking-wider text-gray-800 uppercase">
                        Formula 1
                    </span>
                    <span className="text-xs font-medium tracking-wider text-gray-800 uppercase">
                        Racing Graphics
                    </span>
                </div>
            </div>
        </section>
    );
};

export default Unnamed;
