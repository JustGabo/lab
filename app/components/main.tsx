"use client"
import React, { useEffect } from 'react'
import Header from './header'
import Hero from './hero'
import Projects from '@/projects.json'
import ProjectCard from './project-card'
import Lenis from 'lenis'
import Footer from './footer'
const Main = () => {

    useEffect(() => {
        const lenis = new Lenis();

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
    }, []);


    return (
        <div className='bg-white p-5'>
            <Header />
            <Hero />
            <div className='grid grid-cols-2 gap-5'>
                {Projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
            <Footer />
        </div>
    )
}

export default Main