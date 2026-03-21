"use client";
import gsap from "gsap";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Second = () => {
    const mainContainer = useRef(null);
    const [rowIndices, setRowIndices] = useState<number[]>([]);
    const blackContainer = useRef(null);
    const secondText = useRef<HTMLParagraphElement>(null);
    const [bringText, setBringText] = useState(false);
    const [secondTextHeight, setSecondTextHeight] = useState(0);

    // Generar los índices de fila aleatorios solo en el cliente
    useEffect(() => {
        setRowIndices(
            Array.from({ length: 80 }).map(() => Math.floor(Math.random() * 8)),
        );
    }, []);

    useLayoutEffect(() => {
        // Solo inicializar las animaciones cuando los índices estén listos
        if (rowIndices.length === 0) return;

        gsap.registerPlugin(ScrollTrigger);

        // Crear una timeline que ilumina cada fila secuencialmente
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: mainContainer.current,
                start: "top 70%",
                end: "bottom center",
                scrub: true,
                // markers: true,
            },
        });
        
        const tl2 = gsap.timeline({
            scrollTrigger: {
                trigger: blackContainer.current,
                start: "top 80%",
                end: "top top",
                scrub: true,
                markers: true,
            },
        });

        tl2.from(".through-text", {
            x: 100,
            // duration: 1,
            // ease: "none",
        }, 0).from(".fined-text", {
            x: 150,
            // duration: 1,
            // ease: "none",
        }, 0)

        // Animar cada fila (0-7) en secuencia durante el scroll
        // Cada fila ocupa 1/8 del timeline total (0.125 cada una)
        for (let rowIndex = 0; rowIndex < 8; rowIndex++) {
            tl.to(`[data-row="${rowIndex}"]`, {
                backgroundColor: "#000",
                duration: 0.125, // Cada fila ocupa 1/8 del timeline
            }, rowIndex * 0.125); // Cada fila comienza en su momento (0, 0.125, 0.25, etc.)
        }

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, [rowIndices]);

    return (
        <div ref={mainContainer} className="bg-[#F8F7F1] mb-1 w-full">
            <div className="w-full grid grid-cols-10 grid-rows-8">
                {rowIndices.length > 0
                    ? Array.from({ length: 80 }).map((_, index) => {
                        const rowIndex = rowIndices[index];

                        return (
                            <div
                                key={index}
                                data-row={rowIndex}
                                className="transform w-full bg-transparent h-[18vh]"
                            >
                                {/* {index} */}
                            </div>
                        );
                    })
                    : Array.from({ length: 80 }).map((_, index) => (
                        <div
                            key={index}
                            className="transform w-full bg-transparent h-[18vh]"
                        />
                    ))}
            </div>
            <div className="w-full h-[100vh] bg-black" />
            <div
                ref={blackContainer}
                className="flex overflow-y-hidden flex-col text-[#cdcdcd] bg-black relative justify-center h-[100vh]"
            >
                <div className="w-full h-full text-[13vw] leading-36 uppercase font-extrabold whitespace-nowrap left-0 flex-nowrap">
                    <div className="flex flex-col items-start top-0 text-[13vw] leading-36 uppercase font-extrabold whitespace-nowrap left-0 flex-nowrap">
                        {/* <p
                            ref={secondText}
                            className={`experience-text  transition-all duration-500  ${
                                bringText
                                    ? "opacity-100 delay-700"
                                    : "opacity-100"
                            } relative`}
                        >
                            Defined
                        </p> */}

                        <div className="flex">
                            <p>De</p>
                            <p className="fined-text">Fined</p>
                        </div>

                        <p
                            style={{
                                top: `${secondText.current?.getBoundingClientRect().height}px`,
                            }}
                            className={`first-text absolute through-text x-[200px] ml-2 opacity-0 ${
                                bringText &&
                                `delay-700`
                            }`}
                        >
                            Through
                        </p>
                    </div>

                    <div className="absolute experience-container flex flex-col items-end bottom-0 text-[13vw] leading-36 uppercase font-extrabold whitespace-nowrap right-0 flex-nowrap">
                        <p
                            style={{
                                bottom: `${bringText ? secondTextHeight : 0}px`,
                            }}
                            className={`first-text the-text opacity-0 transition-all duration-500 ${
                                bringText &&
                                `delay-700`
                            }`}
                        >
                            The
                        </p>
                        <p
                            ref={secondText}
                            className={`experience-text resonance-text transition-all duration-500  ${
                                bringText
                                    ? "opacity-100 delay-700"
                                    : "opacity-100"
                            } relative`}
                        >
                            Resonance
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Second;
