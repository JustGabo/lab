"use client";
import React, { useEffect, useRef, useState } from "react";
import Header from "./header";
import Hero from "./hero";
import Projects from "@/projects.json";
import ProjectCard from "./project-card";
import Lenis from "lenis";
import Footer from "./footer";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";

const projects = [
    {
        id: 1,
        name: "Project 1",
        slug: "Development",
        src: "/shelter/cozy-interior-design-with-orange-armchair-decor.jpg",
        color: "#ff963a",
    },
    {
        id: 2,
        name: "Project 2",
        slug: "Design & Development",
        src: "/shelter/elegant-rendering-interior-design.jpg",
        color: "#d3c8bf",
    },
    {
        id: 3,
        name: "Project 3",
        slug: "Development",
        src: "/shelter/cozy-interior-design-with-orange-armchair-decor.jpg",
        color: "#ff963a",
    },
    {
        id: 4,
        name: "Project 4",
        slug: " Design & Development",
        src: "/shelter/cozy-interior-design-with-orange-armchair-decor.jpg",
        color: "#ff963a",
    },
    {
        id: 5,
        name: "Project 5",
        slug: " Design & Development",
        src: "/shelter/cozy-interior-design-with-orange-armchair-decor.jpg",
        color: "#ff963a",
    },
];

const Main = () => {
    useEffect(() => {
        const lenis = new Lenis();

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
    }, []);

    const [modal, setModal] = useState<{ active: boolean; index: number }>({
        active: false,
        index: 0,
    });

    return (
        <div className="bg-white overflow-hidden p-5 relative">
            {
                /* <Header />
            <Hero />
            <div className='grid grid-cols-2 gap-5'>
                {Projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
            <Footer /> */
            }

            <div className="w-full h-[calc(100vh-40px)] flex items-center justify-center">
                <ul className="text-neutral-800 w-[40vw] flex flex-col">
                    {Projects.map((project, index) => (
                        <Link
                            className="text-3xl group font-medium"
                            href={`${project.link}`}
                            key={project.id}
                        >
                            <li
                                className={`flex border-b py-9 px-5 text-neutral-500 border-neutral-200 items-center justify-between ${
                                    index === 0 ? "border-t" : "border-t-none"
                                }`}
                                onMouseEnter={() => {
                                    setModal({ active: true, index: index });
                                }}
                                onMouseLeave={() => {
                                    setModal({ active: false, index: index });
                                }}
                            >
                                <h2 className="transition-all duration-300 group-hover:text-neutral-800 group-hover:-translate-x-3">
                                    {project.title}
                                </h2>

                                <p className="font-medium text-base transition-all duration-300 text-neutral-500 group-hover:translate-x-3 group-hover:text-neutral-800">
                                    {project.description}
                                </p>
                            </li>
                        </Link>
                    ))}
                </ul>
            </div>
            <Modal modal={modal} projects={Projects} />
        </div>
    );
};

export default Main;

function Modal(
    { modal, projects }: {
        modal: { active: boolean; index: number };
        projects: {
            id: number;
            title: string;
            description: string;
            image: string;
            color: string;
        }[];
    },
) {
    const container = useRef(null);
    const cursor = useRef(null);
    // const cursorText = useRef(null);

    const scaleAnimation = {
        initial: { scale: 0, x: "-50%", y: "-50%" },
        open: {
            scale: 1,
            x: "-50%",
            y: "-50%",
            transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] as const },
        },
        closed: {
            scale: 0,
            x: "-50%",
            y: "-50%",
            transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] as const },
        },
    };

    const { active, index } = modal;

    useEffect(() => {
        const moveContainerX = gsap.quickTo(container.current, "left", {
            duration: 0.8,
            ease: "power3",
        });
        const moveContainerY = gsap.quickTo(container.current, "top", {
            duration: 0.8,
            ease: "power3",
        });

        // const moveCursorX = gsap.quickTo(cursor.current, "left", {
        //     duration: 0.5,
        //     ease: "power3",
        // });
        // const moveCursorY = gsap.quickTo(cursor.current, "top", {
        //     duration: 0.5,
        //     ease: "power3",
        // });

        // const moveCursorTextX = gsap.quickTo(cursorText.current, "left", {
        //     duration: 0.45,
        //     ease: "power3",
        // });
        // const moveCursorTextY = gsap.quickTo(cursorText.current, "top", {
        //     duration: 0.45,
        //     ease: "power3",
        // });

        window.addEventListener("mousemove", (e: MouseEvent) => {
            const { clientX, clientY } = e;
            moveContainerX(clientX);
            moveContainerY(clientY);
            // moveCursorX(clientX);
            // moveCursorY(clientY);
            // moveCursorTextX(clientX);
            // moveCursorTextY(clientY);
        });
    }, []);

    return (
        <>
            <motion.div
                ref={container}
                variants={scaleAnimation}
                initial="initial"
                animate={active ? "open" : "closed"}
                className="w-[300px] pointer-events-none z-10 h-[250px] overflow-hidden top-0 absolute flex items-center justify-center"
            >
                <motion.div
                    style={{
                        top: `${index * -100}%`,
                        transition: "top 0.5s cubic-bezier(0.76, 0, 0.24, 1)",
                    }}
                    className="w-full h-full absolute"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            style={{ backgroundColor: project.color }}
                            key={project.id}
                            className="relative bg-[#343434] w-full h-full flex items-center justify-center"
                        >
                            <Image
                                className="h-auto"
                                src={project.image}
                                width={250}
                                height={0}
                                alt="image"
                            />
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* <motion.div
                ref={cursor}
                variants={scaleAnimation}
                style={{ backgroundColor: projects[index].color }}
                initial="initial"
                animate={active ? "open" : "closed"}
                className="aspect-square w-[60px] rounded-full pointer-events-none absolute z-50 flex items-center justify-center"
            >
            </motion.div> */}

            {/* <motion.div
                ref={cursorText}
                variants={scaleAnimation}
                initial="initial"
                animate={active ? "open" : "closed"}
                className="aspect-square w-[60px] rounded-full bg-transparent transition-transform duration-75 pointer-events-none absolute z-50  flex items-center justify-center"
            >
                <span className="text-white text-xs font-medium">View</span>
            </motion.div> */}
        </>
    );
}
