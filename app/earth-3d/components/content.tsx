"use client";
import React, { useEffect } from "react";
import Earth from "./earth";
import Projects from "./projects";
import Lenis from "lenis";

const Content = () => {

    useEffect(() => {
        const lenis = new Lenis();
        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }, []);

    return (
            <div className="h-[60vw] mt-[100vh] mb-[100vh] bg-neutral-800 relative flex items-center justify-center">
                <Earth />
                <div className="absolute h-screen w-full top-0">
                    <Projects />
                </div>
        </div>
    );
};

export default Content;
