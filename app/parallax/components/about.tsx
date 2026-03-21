"use client";
import Typography from "@/app/components/typography";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import React, { useRef } from "react";
import {useScroll, useTransform, motion} from 'framer-motion'

const About = () => {

    const container = useRef(null);
    const scrollYProgress = useScroll({
        target: container,
        offset: ["start end", "end start"],
    });
    const y = useTransform(scrollYProgress.scrollYProgress, [0, 1], [0, -125]);
    const y2 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [0, -200]);
    const y3 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [0, -150]);

    return (
        <div ref={container} className="about-container">
            <div className="about-header">
                <Typography
                    className="about-header-text"
                    variant="h6"
                    weight="normal"
                >
                    About us
                </Typography>
                <div className="discover-container">
                    <Typography
                        className="discover-text"
                        variant="h6"
                        weight="normal"
                    >
                        Discover more
                    </Typography>
                    <MoveUpRight className="w-4 h-4 text-black" />
                </div>
            </div>

            <section className="about-content">
                <article className="about-content-article">
                    <div className="about-content-article-img-container relative">
                        <motion.div style={{ y: y2 }} className="w-[33vw] h-[60vh] absolute top-0 left-[22vw]">
                            <div className="w-full h-full relative">
                                <Image
                                    src="/parallax/about/model3.jpg"
                                    alt="about-image-1"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </motion.div>

                        <motion.div style={{ y }} className="w-[35vw] h-[90vh] absolute top-[20vh] left-0">
                            <div className="w-full h-full relative">
                                <Image
                                    src="/parallax/about/model4.png"
                                    alt="about-image-1"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                    <div className="about-content-article-text-container">
                        <div className="about-content-article-inner-text-container">
                            <Typography
                                variant="small"
                                weight="normal"
                                className="about-content-article-text"
                            >
                                Parallax combines expert craftmanship with a
                                commitment to sustanability and modern design.
                            </Typography>

                            <Typography
                                variant="h6"
                                weight="normal"
                                className="about-content-article-text-2"
                            >
                                21
                            </Typography>
                        </div>
                    </div>
                </article>
                <article className="about-content-article">
                    <div className="about-content-article-text-container">
                        <div className="about-content-article-inner-text-container">
                            <Typography
                                variant="small"
                                weight="normal"
                                className="about-content-article-text second-about-text"
                            >
                                Parallax is a Dominican house founded in 2021 by
                                a group of friends who are passionate about
                                design and architecture.
                            </Typography>
                            <Typography
                                variant="h6"
                                weight="normal"
                                className="about-content-article-text-3"
                            >
                                Authentic
                            </Typography>
                        </div>
                    </div>
                    <div className="about-content-article-img-container relative">
                        <motion.div style={{ y: y2 }} className="w-[25vw] h-[70vh] absolute -top-[15vh] left-[10vw]">
                            <div className="w-full h-full relative">
                                <Image
                                    src="/parallax/about/model2.png"
                                    alt="about-image-1"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </motion.div>

                        <motion.div style={{ y:y3 }} className="w-[30vw] h-[65vh] absolute top-[10vh] right-0">
                            <div className="w-full h-full relative">
                                <Image
                                    src="/parallax/about/model1.png"
                                    alt="about-image-1"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </motion.div>
                    </div>
                </article>
            </section>
        </div>
    );
};

export default About;
