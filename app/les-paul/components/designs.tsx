"use client";
import gsap from "gsap";
import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

const Designs = () => {
    const thirdMainContainer = useRef(null);
    const translateText = useRef(null);
    const imageContainer = useRef(null);

    useLayoutEffect(() => {

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: thirdMainContainer.current,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
                pin: true,
                // markers: true,
            },
        });

        tl.to(imageContainer.current, {
            width: "55%",
            height: "75%",
        },0);
        tl.to(translateText.current, {
            top: "1%",
        },0);

        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);
  return (
    <div ref={thirdMainContainer} className="h-[150vh] relative w-full text-[#010101] bg-[#F8F7F1] ">
        <div className="w-full px-5 mx-auto h-screen flex pt-10  items-start justify-between">
            <div className="absolute top-0 left-0 z-50 w-full h-screen flex items-center justify-center">
            <div ref={imageContainer} className="w-[30%] h-[35%] relative border">
                <Image src="/les-paul/les-paul-1.png" alt="designs-1" fill className="object-cover" />
            </div>
            </div>
            <h3 className="text-[14vw] leading-none tracking-[-0.08em] font-medium">  Our</h3>
            <div className="h-screen">
            <h3 ref={translateText} className="text-[16vw] leading-none tracking-[-0.05em] relative top-[60%] font-medium">Designs</h3>

            </div>
        </div>
    </div>
  )
}

export default Designs