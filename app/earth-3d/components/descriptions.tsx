'use client';

import React from 'react';

function crop(string: string, maxLength: number) {
    return string.substring(0, maxLength);
}

interface Project {
    title: string;
    description: string;
    speed: number;
}

export default function Descriptions({ data, selectedProject }: { data: Project[]; selectedProject: number | null }) {
    return (
        <div className="absolute top-[3px] left-0 h-full w-full z-[2] pointer-events-none">
            {data.map((project, i) => {
                const { title, description } = project;
                const isSelected = selectedProject === i;
                return (
                    <div
                        key={i}
                        className="absolute top-0 left-0 h-full w-full bg-[#ec4e39] flex justify-between items-center pl-[10%] pr-[10%] transition-[clip-path_0.4s]"
                        style={{
                            clipPath: isSelected ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)',
                            zIndex: isSelected ? 2 : 1,
                        }}
                    >
                        <p className="text-[#010101] uppercase font-bold text-[8vw] leading-[7.5vw] m-0 relative z-[1]">
                            {crop(title, 9)}
                        </p>
                        <p className="w-[40%] text-[1vw] font-bold">{description}</p>
                    </div>
                );
            })}
        </div>
    );
}
