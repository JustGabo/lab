'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface Project {
    title: string;
    description: string;
    speed: number;
}

interface TitleData extends Project {
    i: number;
}

interface TitleProps {
    data: TitleData;
    setSelectedProject: (index: number | null) => void;
}

function Title({ data, setSelectedProject }: TitleProps) {
    const container = useRef<HTMLDivElement>(null);
    const { title, speed, i } = data;

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start end', `${25 / speed}vw end`],
    });

    const clipProgress = useTransform(scrollYProgress, [0, 1], [100, 0]);
    const clipPath = useTransform(clipProgress, (v) => `inset(0 ${v}% 0 0)`);

    return (
        <div
            ref={container}
            className="font-bold m-0 text-[7vw]"
        >
            <div
                className="relative cursor-pointer"
                onMouseOver={() => setSelectedProject(i)}
                onMouseLeave={() => setSelectedProject(null)}
            >
                <motion.p
                    className="absolute uppercase top-0 left-0 z-[2] text-[#e7983e] font-bold leading-tight m-0 "
                    style={{ clipPath }}
                >
                    {title}
                </motion.p>
                <p className="block absolute uppercase top-0 z-[1] font-bold leading-tight m-0 text-[#313131] ">{title}</p>
            </div>
        </div>
    );
}

interface TitlesProps {
    data: Project[];
    setSelectedProject: (index: number | null) => void;
    selectedProject: number | null;
}

export default function Titles({ data, setSelectedProject }: TitlesProps) {
    return (
        <div className="flex-1 flex flex-col gap-[14vh]">
            {data.map((project, i) => (
                <Title
                    key={i}
                    data={{ ...project, i }}
                    setSelectedProject={setSelectedProject}
                />
            ))}
        </div>
    );
}
