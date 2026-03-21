"use client"
import React, { useEffect } from 'react'
import Hero from './hero'
import Lenis from 'lenis';
import RedBg from './red-bg';
import CardSections from './cards-section';
import Unnamed from './unnamed';

const F1Content = () => {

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
        <Hero/>
        <RedBg/>
        <CardSections/>
        <Unnamed/>
    </div>
  )
}

export default F1Content