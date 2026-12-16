"use client";
import Image from "next/image";
import gsap from "gsap";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Hero = () => {
    const littleContainer = useRef(null);
    const mainContainer = useRef(null);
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
                trigger: mainContainer.current,
                start: "top top",
                end: "50% 50%",
                scrub: true,
                // markers: true,
                pin: true,
                // onUpdate: (self) => {
                //     if (self.progress >= 0.75) {
                //         setBringText(true);
                //     } else {
                //         setBringText(false);
                //     }
                // },
            },
        });

        const tl2 = gsap.timeline({
            scrollTrigger: {
                trigger: secondContainer.current,
                start: "30% 30%",
                end: "50% 60%",
                scrub: true,
                // markers: true,
            },
        });

        tl2.to(".first-text", {
            opacity: 1,
        }, 0).to(".opacity-text", {
            opacity: 1,
        }, 0);

        // tl2.to(".first-text", {
        //     opacity: 1,
        // }, 0).to(".design-text", {
        //     top: secondText.current?.getBoundingClientRect().height,
        // },1).to(".into-text", {
        //     bottom: secondText.current?.getBoundingClientRect().height,
        // },1).to(".opacity-text", {
        //     opacity: 1,
        // },1.3)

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
            ref={mainContainer}
            className="flex flex-col z-50  text-[#505050] relative justify-center h-[200vh]"
        >
            <div
                ref={secondContainer}
                className="w-full h-[200vh] absolute top-0 left-0"
            />
            <div className="h-screen bg-white w-full flex items-center justify-center z-50">
                <div
                    className="w-[25vw] h-[30vh] overflow-hidden z-50 bg-[#F8F7F1] text-[#505050]"
                    ref={littleContainer}
                >
                    <div className="w-full h-full relative flex items-center justify-center">
                        <h2
                            ref={title}
                            className="uppercase font-bold text-xs tracking-[0.6em]"
                        >
                            Les paul
                        </h2>
                        <div className="absolute flex flex-col items-start top-0 text-[14vw] leading-40 uppercase font-extrabold whitespace-nowrap left-0 flex-nowrap">
                            <p
                                ref={secondText}
                                className={`experience-text opacity-text   transition-all duration-00  ${
                                    bringText
                                        ? "opacity-100 dela-700"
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
                                className={`first-text design-text absolut opacity-0 transition-all duration-00 ${
                                    bringText &&
                                    `dela-700`
                                }`}
                            >
                                Design
                            </p>
                        </div>
                        <div className="absolute experience-container flex flex-col items-end bottom-0 text-[14vw] leading-40 uppercase font-extrabold whitespace-nowrap right-0 flex-nowrap">
                            <p
                                style={{
                                    bottom: `${
                                        bringText ? secondTextHeight : 0
                                    }px`,
                                }}
                                className={`first-text into-text absolut opacity-0 transition-all duration-00 ${
                                    bringText &&
                                    `dela-700`
                                }`}
                            >
                                Into
                            </p>
                            <p
                                ref={secondText}
                                className={`experience-text opacity-text transition-all duration-00  ${
                                    bringText
                                        ? "opacity-100 dela-700"
                                        : "opacity-0"
                                } relative`}
                            >
                                Experience
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="h-[100vh] w-full top-0 left-0">
                <div className="h-[100vh] w-full bottom-0 left-0 absolute bg-[#F8F7F1]">
                    <div className="w-full h-screen px-16 flex items-center">
                        <div className="text-center w-[60%] mx-auto uppercase font-medium leading-7 text-2xl">
                            <p>
                                Les Paul reshaped the sound of modern music,
                                {"  "}
                                <span className="font-light italic">
                                    becoming a symbol of power and expression
                                </span>{" "}
                                through its bold design, rich tone, and enduring
                                influence.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;

//   gsap.to(title.current, {
//     scrollTrigger: {
//       trigger: mainContainer.current,
//       start: "top top",
//       end: "50% 50%",
//       scrub: true,
//       pin: true,
//       markers: true,
//     },
//     fontSize: "25px",
//   });
