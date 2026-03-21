'use client';
import React, { useEffect } from 'react'
import LightHero from './hero'
import Lenis from 'lenis';
import SecondLightSection from './second';
import LateralLamp from './lateral-lamp';
import DataSection from './data-section';
import Footer from './footer';

const LightContent = () => {

    useEffect(() => {
        const lenis = new Lenis();
        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }, []);

  return (
    <div className="bg-black min-h-full">
        <LightHero/>
        <SecondLightSection/>
        <LateralLamp/>
        <DataSection/>
        <Footer/>
    </div>
  )
}

export default LightContent