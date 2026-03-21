"use client";
import Lenis from 'lenis';
import React, { useEffect, useState } from 'react'
import GalleryCard from './gallery-card'
import { useMotionValue, useSpring } from 'framer-motion';

const projects = [
    {
        name: 'Project 1',
        image: '/scroll-gallery/fwn-cover.webp',
        handle: 'alex-turner.jpg',
    },
    {
        name: 'Project 2',
        image: '/scroll-gallery/rca-cover.webp',
        handle: 'julian.jpg',
    },
    {
        name: 'Project 3',
        image: '/immersive-scroll/lake.jpg',
        handle: 'lake.jpg',
    },
    {
        name: 'Project 4',
        image: '/immersive-scroll/robot.jpg',
        handle: 'robot.jpg',
    },
]

const Content = () => {

    const options = {
        damping: 20,
    }

    const mousePosition = {
        x: useSpring(useMotionValue(0), options),
        y: useSpring(useMotionValue(0), options),
    };

    const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const targetX = clientX - window.innerWidth / 2 * 0.15;
        const targetY = clientY - window.innerWidth / 2 * 0.20;
        mousePosition.x.set(targetX);
        mousePosition.y.set(targetY);
    }

    useEffect(()=>{
        window.addEventListener("mousemove", handleMouseMove);

        return ()=> window.removeEventListener("mousemove", handleMouseMove);
    },[])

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
        {projects.map((project) => (
            <GalleryCard key={project.name} mousePosition={mousePosition} handle={project.handle} image={project.image} />
        ))}
    </div>
  )
}

export default Content