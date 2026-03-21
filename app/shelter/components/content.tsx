"use client"
import React, { useEffect } from "react";
import Hero from "./hero";
import Lenis from "lenis";
import Mockup from "./mockup";
import Footer from "./footer";
import Second from "./second";
import MainGrid from "./main-grid";

const ShelterContent = () => {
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
            <Hero />
            {/* <Mockup/> */}
            <MainGrid/>
            {/* <Second/> */}
            <Footer/>
        </div>
    );
};

export default ShelterContent;
