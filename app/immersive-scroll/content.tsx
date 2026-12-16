"use client";
import React, { useEffect, useRef } from "react";
import "./style.css";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Typography from "../components/typography";

const Content = () => {
    const container = useRef(null);

    const scrollYProgress = useScroll({
        target: container,
        offset: ["start start", "end end"],
    });

    const grayscale = useTransform(scrollYProgress.scrollYProgress, [0, 1], [
        100,
        0,
    ]);

    const scale4 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [
        1,
        4,
    ]);
    const scale5 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [
        1,
        5,
    ]);
    const scale6 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [
        1,
        6,
    ]);
    const scale8 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [
        1,
        8,
    ]);
    const scale9 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [
        1,
        9,
    ]);

    const pictures = [
        {
            src: "/immersive-scroll/lake.jpg",
            scale: scale4,
        },
        {
            src: "/immersive-scroll/robot.jpg",
            scale: scale5,
        },
        {
            src: "/immersive-scroll/desert.jpg",
            scale: scale6,
        },
        {
            src: "/immersive-scroll/razorbill.jpg",
            scale: scale5,
        },
        {
            src: "/immersive-scroll/rock.jpg",
            scale: scale6,
        },
        {
            src: "/immersive-scroll/eye.jpg",
            scale: scale8,
        },
        {
            src: "/immersive-scroll/wood.jpg",
            scale: scale9,
        },
    ];

    return (
        <div className="main-container bg-black">
            <div className="title-container">
                <Typography variant="h6" weight="normal">
                    Scroll down to see the magic.
                </Typography>
            </div>
            <div ref={container} className="containers w-full">
                <div className="sticky-div">
                    {pictures.map((picture, index) => (
                        <motion.div
                            style={{ scale: picture.scale }}
                            key={index}
                            className="element"
                        >
                            <div className="image-container">
                                <Image
                                    src={picture.src}
                                    alt="image"
                                    fill
                                    className="image"
                                />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Content;
