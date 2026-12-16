"use client";
import gsap from "gsap";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

const Reframe = () => {
    const mainContainer = useRef(null);
    const [rowIndices, setRowIndices] = useState<number[]>([]);
    const whiteContainer = useRef(null);
    const collaborationTextContainer = useRef(null);
    const textsScrollReference = useRef(null)
    const secondText = useRef<HTMLParagraphElement>(null);
    const legacyContainer = useRef(null);
    const [bringText, setBringText] = useState(false);
    const [secondTextHeight, setSecondTextHeight] = useState(0);
    // const videoRef = useRef<HTMLVideoElement>(null);

    // useEffect(() => {
    //     if (videoRef.current) {
    //         videoRef.current.play().catch((err) => {
    //             console.log("Autoplay blocked:", err);
    //         });
    //     }
    // }, []);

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
                trigger: whiteContainer.current,
                start: "top 98%",
                end: "top top",
                scrub: 1,
                // markers: true,
            },
        });

        tl2.from(".beauty-text", {
            x: 150,
            duration: 2,
            // ease: "none",
        }, 0).from(".frame-text", {
            x: 200,
            duration: 2,
            // ease: "none",
        }, 0).to(".as-text", {
            x: 0,
            duration: 2,
        }, 0).to(".resonance-text2", {
            x: 0,
            duration: 2,
        }, 0.5);

        const tlText = gsap.timeline({
            scrollTrigger: {
                trigger: textsScrollReference.current,
                start: "top 90%",
                end: "top top",
                scrub: true,
                // markers: true,
            },
        });
        
        // 👉 ENTRA GIBSON
        tlText.to(".gibson-text", {
            opacity: 1,
            y: 0,
            duration: 1,
        });
        
        // 👉 SE MANTIENE
        tlText.to(".gibson-text", {
            opacity: 1,
            duration: 0.5,
        });
        
        // 👉 CROSSFADE 🔥
        tlText.to(".gibson-text", {
            opacity: 0,
            y: -10,
            duration: 1,
        })
        .to(".epiphone-text", {
            opacity: 1,
            y: 0,
            duration: 1,
        }, 3); // 🔥 mismo tiempo que el anterior
        
        // 👉 OPCIONAL: que también salga después
        // tlText.to(".epiphone-text", {
        //     opacity: 0,
        //     y: -10,
        //     duration: 1,
        // });



        // const tlText = gsap.timeline({
        //     scrollTrigger: {
        //         trigger: textsScrollReference.current,
        //         start: "top 85%",
        //         end: "top 15%",
        //         scrub: true,
        //         markers: true,
        //     },
        // });
        
        // // entra
        // tlText.to(".gibson-text", {
        //     opacity: 1,
        //     y: 0,
        //     duration: 1,
        // });
        
        // // se mantiene un poco (opcional)
        // tlText.to(".gibson-text", {
        //     opacity: 1,
        //     duration: 0.5,
        // });
        
        // // sale
        // tlText.to(".gibson-text", {
        //     opacity: 0,
        //     y: -10,
        //     duration: 1,
        // });



        // gsap.to(".gibson-text", {
        //     alpha: 1,
        //     y: 0,
        //     duration: 2,
        //     scrollTrigger: {
        //         trigger: textsScrollReference.current,
        //         start: "top 85%",
        //         end: "top 75%",
        //         // markers: true,
        //         scrub: true,
        //     },
        // });

        // gsap.to(".gibson-text", {
        //     alpha: 0,
        //     y: -10,
        //     duration: 2,
        //     scrollTrigger: {
        //         trigger: textsScrollReference.current,
        //         start: "top 15%",
        //         end: "top 5%",
        //         markers: true,
        //         scrub: true,
        //     },
        // });

        // Animar cada fila (0-7) en secuencia durante el scroll
        // Cada fila ocupa 1/8 del timeline total (0.125 cada una)

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, [rowIndices]);

    return (
        <div ref={mainContainer} className="bg-[#F8F7F1] mb-1 w-full relative">
            <div
                ref={whiteContainer}
                className="flex overflow-y-hidden z-50 flex-col bg-white b-[#cdcdcd] text-black relative justify-center h-[100vh]"
            >
                <div className="w-full h-full text-[13vw] leading-40 uppercase font-extrabold whitespace-nowrap left-0 flex-nowrap">
                    <div className="flex flex-col items-start top-0 text-[13vw] leading-40 uppercase font-extrabold whitespace-nowrap left-0 flex-nowrap">
                        {
                            /* <p
                            ref={secondText}
                            className={`experience-text  transition-all duration-500  ${
                                bringText
                                    ? "opacity-100 delay-700"
                                    : "opacity-100"
                            } relative`}
                        >
                            Defined
                        </p> */
                        }

                        <div className="flex">
                            <p>Re</p>
                            <p className="frame-text">Frame</p>
                        </div>

                        <p
                            style={{
                                top: `${secondText.current?.getBoundingClientRect().height}px`,
                            }}
                            className={`first-text absolute beauty-text ml-2 opacity-0 ${
                                bringText &&
                                `delay-700`
                            }`}
                        >
                            Beauty
                        </p>
                    </div>

                    <div className="absolute experience-container flex flex-col items-end bottom-0 text-[13vw] leading-40 uppercase font-extrabold whitespace-nowrap right-0 flex-nowrap">
                        <p
                            className={`first-text as-text -translate-x-[250px] ${
                                bringText &&
                                `dela-700`
                            }`}
                        >
                            As
                        </p>
                        <p
                            ref={secondText}
                            className={`resonance-text2 -translate-x-[350px]`}
                        >
                            Resonance
                        </p>
                    </div>
                </div>
            </div>

            {/* <div className="h-[20vh] w-full bg-white" /> */}

            <div
                ref={legacyContainer}
                className="flex flex-col relative items-center justify-center bg-white min-h-screen text-center isolate"
            >
                <div
                    ref={collaborationTextContainer}
                    className="flex items-center sticky bg-red- top-0 z-50  justify-center h-screen w-full"
                >
                    <h3 className="text-black mix-blend-difference gibson-text backdrop-blur-sm text-2xl opacity-0 translate-y-10 w-[30%] text-center uppercase font-bold">
                        Les Paul’s collaboration with Gibson shaped the sound of
                        generations
                    </h3>

                    <h3 className="text-black epiphone-text  absolute text-2xl opacity-0 translate-y-10 w-[30%] text-center uppercase font-bold">
                        while Epiphone carried that legacy to players around the
                        world.
                    </h3>
                </div>

                <div ref={textsScrollReference} className="h-[100vh] w-full z-0 flex justify-center">
                </div>
            </div>
        </div>
    );
};

export default Reframe;
