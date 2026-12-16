"use client";
import React, { useEffect } from "react";
import Hero from "./hero";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Second from "./second";
import Designs from "./designs";
import Define from "./define";
import Featured from "../featured";
import Reframe from "./reframe";
import Legacy from "./legacy";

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
            <div className="overflow-x-hidden z-50">
                <Hero />
            </div>
            {
                /* <div className="overflow-x-hidden">
            <Designs/>
            </div> */
            }
            {
                /* <div className="overflow-x-hidden">
                <Define />
            </div> */
            }
            <div className="bg-black z-50 mb-[100vh]">
                <Second />
                <Featured />
                <Reframe />
                {/* <Legacy/> */}
            </div>

            <footer className="h-screen w-full px-10 py-5 -z-10 fixed bottom-0 bg-black text-white flex items-center justify-center">
                <div className="mt-auto w-full flex items-center justify-between">
                    <p className="uppercase">Gabriel Soriano 2026</p>
                    
                    <div className="flex items-center gap-3 uppercase text-neutral-400">
                        <p>Website</p>
                        <p>Showcase</p>
                        <p>Articles</p>
                    </div>

                    <div className="flex items-center gap-3 uppercase text-neutral-400">
                        <p>+1-809-793-2183</p>
                        <p>Contact</p>
                    </div>
                </div>

                <div/>
            </footer>
        </div>
    );
};

export default Content;
