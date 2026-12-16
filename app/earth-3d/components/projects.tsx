'use client';

import React, { useState } from 'react';
import Titles from '../components/titles';
import Descriptions from './descriptions';

const data = [
    {
        title: 'Ford',
        description: 'Working on the Next-Gen automotive experience.',
        speed: 0.5,
    },
    {
        title: 'UFC',
        description: 'Developed the Future of fight night digital experiences.',
        speed: 0.67,
    },
    {
        title: 'Lincoln',
        description: 'Defined the visual concept for luxury automotive.',
        speed: 0.8,
    },
    {
        title: 'Royal Caribbean',
        description: 'I was just one person on a ship of creators.',
        speed: 0.5,
    },
    {
        title: 'Sleepiq',
        description: 'Designed a 1M+ users product experience.',
        speed: 0.67,
    },
    {
        title: 'NFL',
        description: 'Explored the Future of sports entertainment.',
        speed: 0.8,
    },
];

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<number | null>(null);

    return (
        <div className="relative flex w-full min-h-screen items-center mt-8 gap-16 p-16">
            <Titles data={data} setSelectedProject={setSelectedProject} selectedProject={selectedProject} />
            {/* <Descriptions data={data} selectedProject={selectedProject} /> */}
        </div>
    );
}
