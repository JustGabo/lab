"use client";
import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import Image from "next/image";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import Header from "./components/header";
import Hero from "./components/hero";
import About from "./components/about";
import Subscribe from "./components/subscribe";
import Footer from "./components/footer";

const images = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg",
    "6.jpg",
    "7.jpg",
    "8.jpg",
    "9.jpg",
    "10.jpg",
];

const useDimension = ()=>{
    const [dimension, setDimension] = useState({
        width: 0,
        height: 0,
    })

    const updateDimension = ()=>{
        const {innerWidth, innerHeight} = window
        setDimension({
            width: innerWidth,
            height: innerHeight,
        })
    }

    useEffect(()=>{
        updateDimension()
        window.addEventListener("resize", updateDimension)
        return ()=>{
            window.removeEventListener("resize", updateDimension)
        }
    }, [])

    return dimension
}

const Content = () => {
    const {height} = useDimension()
    useEffect(() => {
        const lenis = new Lenis();

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
    }, []);

    const container = useRef(null);
    const scrollYProgress = useScroll({
        target: container,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress.scrollYProgress, [0, 1], [0, height * 2]);
    const y2 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [0, height * 3.3]);
    const y3 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [0, height * 1.25]);
    const y4 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [0, height * 3]);


    return (
        <main className="containers">
            <Header/>
            <Hero/>
            <div ref={container} className="colums-container">
                <Column images={[images[0], images[1], images[2]]} y={y} />
                <Column images={[images[5], images[4], images[9]]} y={y2} />
                <Column images={[images[6], images[3], images[7]]} y={y3} />
                <Column images={[images[8], images[2], images[3]]} y={y4} />
            </div>
            <About/>
            <Subscribe/>
            <Footer/>
        </main>
    );
};

const Column = (
    { images, y = 0 }: { images: string[]; y: MotionValue<number> },
) => {
    return (
        <motion.div style={{ y }} className="column">
            {images.map((image, index) => (
                <div key={index} className="image-container">
                    <Image
                        src={`/parallax/${image}`}
                        alt={image}
                        fill
                        className="image"
                    />
                </div>
            ))}
        </motion.div>
    );
};

export default Content;
