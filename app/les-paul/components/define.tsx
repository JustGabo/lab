"use client";
import Image from "next/image";
import gsap from "gsap";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Define = () => {
    const littleContainer = useRef(null);
    const fourthMainContainer = useRef(null);
    const title = useRef(null);
    gsap.registerPlugin(ScrollTrigger);
    const [bringText, setBringText] = useState(false);
    const secondText = useRef<HTMLParagraphElement>(null);
    const secondContainer = useRef(null);
    const [secondTextHeight, setSecondTextHeight] = useState(0);

    const bringTextFunction = () => {
        setBringText(true);
    };

    useLayoutEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: fourthMainContainer.current,
                start: "top top",
                end: "50% 50%",
                scrub: true,
                // markers: true,
                pin: true,
                onUpdate: (self) => {
                    if (self.progress >= 0.75) {
                        setBringText(true);
                    } else {
                        setBringText(false);
                    }
                },
            },
        });

        const tl2 = gsap.timeline({
            scrollTrigger: {
                trigger: secondContainer.current,
                start: "2% top",
                end: "35% 50%",
                scrub: true,
                // markers: true,
            },
        });

        tl2.to(".first-text", {
            opacity: 1,
        }, 0);

        tl.to(littleContainer.current, {
            width: "100%",
            height: "101%",
        }, 0).to(title.current, {
            opacity: 0,
        }, 0);
        // .to(".experience-text", {
        //     x: "0%",
        // }, 1);

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    useEffect(() => {
        if (secondText.current) {
            console.log(
                "height",
                secondText.current.getBoundingClientRect().height,
            );
            setSecondTextHeight(
                secondText.current.getBoundingClientRect().height,
            );
        }
    }, [secondText.current]);

    return (
        <div
            ref={fourthMainContainer}
            className="flex overflow-y-hidden flex-col text-[#505050] bg-[#F8F7F1] relative justify-center h-[100vh]"
        >
            <div className="w-full h-full text-[13vw] leading-40 uppercase font-extrabold whitespace-nowrap left-0 flex-nowrap">
                <div className="flex flex-col items-start top-0 text-[13vw] leading-40 uppercase font-extrabold whitespace-nowrap left-0 flex-nowrap">
                    <p
                        ref={secondText}
                        className={`experience-text  transition-all duration-500  ${
                            bringText ? "opacity-100 delay-700" : "opacity-100"
                        } relative`}
                    >
                        Defined
                    </p>

                    <p
                        // style={{
                        //     top: `${bringText ? secondTextHeight : 0}px`,
                        // }}
                        className={`first-text ml-2  opacity-0 transition-all duration-500 ${
                            bringText &&
                            `delay-700`
                        }`}
                    >
                        Through
                    </p>
                </div>

                <div className="absolut experience-container flex flex-col items-end bottom-0 text-[13vw] leading-40 uppercase font-extrabold whitespace-nowrap right-0 flex-nowrap">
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
                            bringText ? "opacity-100 delay-700" : "opacity-100"
                        } relative`}
                    >
                        Resonance
                    </p>
                </div>
            </div>
                {/* <div className="h-screen w-full flex items-center justify-center">
                    <div
                        className="w-full h-[100vh] overflow-hidden z-40 bg-[#F8F7F1] text-[#505050]"
                        ref={littleContainer}
                    >
                        <div className="w-full h-full relative flex items-center justify-center">
                            <div className="absolute flex flex-col items-start top-0 text-[14vw] leading-40 uppercase font-extrabold whitespace-nowrap left-0 flex-nowrap">
                                <p
                                    ref={secondText}
                                    className={`experience-text  transition-all duration-500  ${
                                        bringText
                                            ? "opacity-100 delay-700"
                                            : "opacity-0"
                                    } relative`}
                                >
                                    Beyond
                                </p>

                                <p
                                    style={{
                                        top: `${
                                            bringText ? secondTextHeight : 0
                                        }px`,
                                    }}
                                    className={`first-text  absolute opacity-0 transition-all duration-500 ${
                                        bringText &&
                                        `delay-700`
                                    }`}
                                >
                                    Design
                                </p>
                            </div>
                            <div className="absolute experience-container flex flex-col items-end bottom-0 text-[14vw] leading-36 uppercase font-extrabold whitespace-nowrap right-0 flex-nowrap">
                                <p
                                    style={{
                                        bottom: `${
                                            bringText ? secondTextHeight : 0
                                        }px`,
                                    }}
                                    className={`first-text absolute opacity-0 transition-all duration-500 ${
                                        bringText &&
                                        `delay-700`
                                    }`}
                                >
                                    Into
                                </p>
                                <p
                                    ref={secondText}
                                    className={`experience-text transition-all duration-500  ${
                                        bringText
                                            ? "opacity-100 delay-700"
                                            : "opacity-0"
                                    } relative`}
                                >
                                    Experience
                                </p>
                            </div>
                        </div>
                    </div>
                </div> */}
            {
                /* <div className="h-[100vh] w-full top-0 left-0">
                <div className="h-[100vh] w-full bottom-0 left-0 absolute bg-[#F8F7F1]">
                    <div className="w-full h-screen px-16 flex items-center">
                        <div className="text-center w-[60%] mx-auto uppercase font-medium leading-7 text-2xl">
                            <p>
                                Oasis redefined 90s rock, becoming a global
                                phenomenon{" "}
                                <span className="font-light italic">
                                    thanks to their attitude,
                                </span>{" "}
                                unforgettable lyrics and songs that are still
                                played{" "}
                                <span className="italic font-light">
                                    around the world today.
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div> */
            }
        </div>
    );
};

export default Define;

//   gsap.to(title.current, {
//     scrollTrigger: {
//       trigger: fourthMainContainer.current,
//       start: "top top",
//       end: "50% 50%",
//       scrub: true,
//       pin: true,
//       markers: true,
//     },
//     fontSize: "25px",
//   });
