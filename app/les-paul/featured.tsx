"use client";
import gsap from "gsap";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

const featuredData = [
    {
        src: "/les-paul/featured/slash.png",
        text: "Slash",
        date: "2009",
    },
    {
        src: "/les-paul/featured/jimmyPage.png",
        text: "Jimmy Page",
        date: "1975",
    },
    {
        src: "/les-paul/featured/vanHalen.png",
        text: "Van Halen",
        date: "1995",
    },
    {
        src: "/les-paul/featured/alexTurner.png",
        text: "Alex Turner",
        date: "2013",
    },
    {
        src: "/les-paul/featured/martyFriedman.png",
        text: "Marty Friedman",
        date: "2006",
    },
    {
        src: "/les-paul/featured/garyMoore.png",
        text: "Gary Moore",
        date: "2012",
    },
    {
        src: "/les-paul/featured/bucketHead1.png",
        text: "BucketHead",
        date: "2005",
    },
    {
        src: "/les-paul/featured/zakkWylde.png",
        text: "Zakk Wylde",
        date: "2010",
    },
    {
        src: "/les-paul/featured/mickTaylor.png",
        text: "Mick Taylor",
        date: "2000",
    },
    {
        src: "/les-paul/featured/billyGibbons.png",
        text: "Billy Gibbons",
        date: "2012",
    },
];

const Featured = () => {
    const textContainer = useRef(null);
    const imagesContainer = useRef(null);
    const bgChangeContainer = useRef(null);
    const bgChanger = useRef(null);

    useLayoutEffect(() => {
        // Solo inicializar las animaciones cuando los índices estén listos

        // ScrollTrigger.create({
        //     trigger: textContainer.current,
        //     start: "top 10%",
        //     markers: true,

        //     onEnter: () => {
        //         gsap.fromTo(".played-text", { y: 10, opacity: 0 }, {
        //             alpha: 1,
        //             y: 0,
        //         });
        //     },

        //     onLeaveBack: () => {
        //         gsap.to(".played-text", {
        //             y: -10,
        //         });
        //     },
        // });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: imagesContainer.current,
                start: "top bottom",
                end: `+=${10 * 350}`,
                scrub: 1,
                // markers: true,
            },
        });

        const tl2 = gsap.timeline({
            scrollTrigger: {
                trigger: imagesContainer.current,
                start: "top 80%",
                end: "bottom -50%",
                // markers: true,
                scrub: true,
            },
        });

        tl2.to(".played-text", {
            alpha: 1,
            y: 0,
            duration: 2,
        });

        tl2.to(".played-text", {
            alpha: 0,
            y: -20,
            duration: 2,
        });

        gsap.to(bgChangeContainer.current, {
            background: "#fff",
            scrollTrigger: {
                trigger: bgChanger.current,
                start: "top 50%",
                end: "top 47%",
                scrub: 1,
                // markers: true
            },
        });

        for (let i = 0; i < 10; i++) {
            const isEven = i % 2 === 0;

            tl.fromTo(
                `.item-${i}`,
                {
                    x: 0, // SIEMPRE empiezan en el centro
                },
                {
                    x: isEven ? -550 : 550,
                    duration: 2,
                    immediateRender: false, // 🔥 ESTO ES LA MAGIA
                },
                i * 0.7,
            );
        }

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    return (
        <div className="min-h-screen bg-black w-full relative">
            <div
                ref={textContainer}
                className="flex items-center sticky top-0 justify-center h-screen w-full"
            >
                <h3 className="text-white played-text text-2xl opacity-0 translate-y-20 w-[30%] text-center uppercase font-semibold">
                    Played by legends, carried through decades, the Les Paul
                    tells stories through every note.
                </h3>
            </div>

            <div
                ref={imagesContainer}
                className=" w-full flex flex-col items-center"
            >
                {
                    /* {Array.from({ length: 10 }).map((_, index) => (
                    <div key={index} className={` relative`}>
                        <div
                            className={`w-[15vw] item-${index} h-[40vh] bg-neutral-500 rounded-lg`}
                        />
                    </div>
                ))} */
                }

                {featuredData.map((item, index) => (
                    <div key={index} className={` relative`}>
                        <div
                            className={`item-${index} text-neutral-300  flex flex-col gap-2`}
                        >
                            <div className="w-[15vw] relative h-[40vh] bg-neutral- rounded-lg">
                                <Image
                                    src={item.src}
                                    alt="Featured Image"
                                    fill
                                    className="object-cover rounded-lg"
                                />
                            </div>
                            <div className="flex items-center gap-1.5 px-2">
                                <p className="">{item.text}</p>
                                <p>{item.date}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="h-[50vh] w-full bg-black" />
            <div ref={bgChangeContainer} className="">
                <div className="h-screen text-container w-full flex items-center justify-end">
                    <p className="text-white w-[50%] text-4xl font-semibold uppercase">
                        Lorem ipsum, dolor sit amet consectetur adipisicing
                        elit. Accusamus, aliquam.
                    </p>
                </div>

                <div
                    ref={bgChanger}
                    className="h-[75vh] w-full flex items-center justify-center"
                />
            </div>
        </div>
    );
};

export default Featured;
