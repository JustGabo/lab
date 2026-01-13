"use client";
import React, { useEffect } from "react";
import Hero from "./hero";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Second from "./second";
import Designs from "./designs";
import Define from "./define";

const Content = () => {
    gsap.registerPlugin(ScrollTrigger);

    useEffect(() => {
        const lenis = new Lenis();

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
    }, []);

    return (
        <div>
            <div className="overflow-x-hidden">
                <Hero />
            </div>
            {
                /* <div className="overflow-x-hidden">
            <Designs/>
            </div> */
            }
            {/* <div className="overflow-x-hidden">
                <Define />
            </div> */}
            <Second />
        </div>
    );
};

export default Content;
