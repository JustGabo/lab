"use client";
import React, { useEffect } from "react";
import Lenis from "lenis";
import Hero from "./hero";
import Navbar from "./navbar";
import Second from "./second";
import CusSection from "./cus";
import Punches from "./punches";
import Footer from "./footer";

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
        <div className="relative flex flex-col gap-24">
            <Navbar/>
            <Hero />
            <Second/>
            <Punches/>
            <CusSection/>
            <Footer/>
        </div>
    );
};

export default Content;
