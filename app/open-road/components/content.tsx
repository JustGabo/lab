import React from 'react'
import BuiltTo from './built-to'

const OpenRoadContent = () => {
  return (
    <div>
        <BuiltTo/>
    </div>
  )
}

export default OpenRoadContent


// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import Image from "next/image";
// import MainGrid from "./main-grid";
// import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
// import Lenis from "lenis";

// const OpenRoadContent1 = () => {
//     return (
//         <section className=" w-full py-5 px-3 bg-neutral-100 flex flex-col gap-20 text-black">
//             {/* Grid: labels + central image */}
//             <div className="flex justify-between gap-14 h-[80vh]">
//                 {/* FORM - top left */}
//                 <div className="flex flex-col items-start h-full justify-between">
//                     <span className="text-5xl md:text-7xl font-bold tracking-tight uppercase">
//                         Form
//                     </span>

//                     <span className="text-xs font-semibold md:text-sm tracking-[0.3em] uppercase text-black/70">
//                         [Philosophy]
//                     </span>
//                 </div>
//                 {/* CULTURE - top right */}

//                 {/* Central image - spans middle */}
//                 <div className="flex w-full">
//                     <div className="flex justify-between w-full gap-3 pt-2">
//                         <div className="flex flex-col w-full gap-5 justify-between h-[95%]">
//                             <div className="relative w-full h-full min-h-[400px] md:min-h-[60vh]">
//                                 <Image
//                                     src="/daniels/carlogo.png"
//                                     alt="Automotive scene - carbon fiber accessories for your vehicle"
//                                     fill
//                                     className="object-cover grayscale"
//                                     sizes="(max-width: 768px) 100vw, 50vw"
//                                     priority
//                                 />
//                             </div>

//                             <div className="uppercase text-xs flex font-medium justify-between ">
//                                 <span className="w-[35%]">
//                                     Each piece is built to endure.
//                                 </span>
//                                 <span className="">To perform.</span>
//                                 <span className="">To belong.</span>
//                             </div>
//                         </div>

//                         {/* FUNCTION - bottom right */}

//                         {/* [PHILOSOPHY] - bottom left */}

//                         <div className="flex flex-col justify-end h-[88%]">
//                             <span className="text-5xl md:text-7xl font-extrabold tracking-tight uppercase">
//                                 Function
//                             </span>
//                         </div>
//                     </div>

//                     {/* Bottom copy block */}
//                     <div className="flex flex-col  w-[35%]  justify-between h-[75%]">
//                         <span className="text-5xl md:text-7xl font-extrabold tracking-tight uppercase">
//                             Culture
//                         </span>
//                         {/* Three phrases */}

//                         {/* Main statement */}
//                         <p className="text-sm w-[75%] md:text-sm font-medium">
//                             We design accessories that carry weight — in
//                             structure, material, and meaning.
//                         </p>
//                     </div>
//                 </div>
//             </div>

//             {/* <Content /> */}

//             <MainGrid />
//         </section>
//     );
// };

// // export default OpenRoadContent1;

// const images = [
//     "1.jpg",
//     "2.jpg",
//     "3.jpg",
//     "4.jpg",
//     "5.jpg",
//     "6.jpg",
//     "7.jpg",
//     "8.jpg",
//     "9.jpg",
//     "10.jpg",
// ];

// const useDimension = () => {
//     const [dimension, setDimension] = useState({
//         width: 0,
//         height: 0,
//     });

//     const updateDimension = () => {
//         const { innerWidth, innerHeight } = window;
//         setDimension({
//             width: innerWidth,
//             height: innerHeight,
//         });
//     };

//     useEffect(() => {
//         updateDimension();
//         window.addEventListener("resize", updateDimension);
//         return () => {
//             window.removeEventListener("resize", updateDimension);
//         };
//     }, []);

//     return dimension;
// };

// export default function OpenRoadContent() {
//     const { height } = useDimension();
//     useEffect(() => {
//         const lenis = new Lenis();

//         function raf(time: number) {
//             lenis.raf(time);
//             requestAnimationFrame(raf);
//         }

//         requestAnimationFrame(raf);
//     }, []);

//     const container = useRef(null);
//     const scrollYProgress = useScroll({
//         target: container,
//         offset: ["start end", "end start"],
//     });

//     const y = useTransform(scrollYProgress.scrollYProgress, [0, 1], [
//         0,
//         height * 2,
//     ]);
//     const y2 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [
//         0,
//         height * 3.3,
//     ]);
//     const y3 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [
//         0,
//         height * 1.25,
//     ]);
//     const y4 = useTransform(scrollYProgress.scrollYProgress, [0, 1], [
//         0,
//         height * 3,
//     ]);

//     return (
//         <main className="containers bg-[#F6F6F6]">
//             <div className="flex justify-between gap-14 h-[80vh]">
//                 {/* FORM - top left */}
//                 <div className="flex flex-col items-start h-full justify-between">
//                     <span className="text-5xl md:text-7xl font-bold tracking-tight uppercase">
//                         Form
//                     </span>

//                     <span className="text-xs font-semibold md:text-sm tracking-[0.3em] uppercase text-black/70">
//                         [Philosophy]
//                     </span>
//                 </div>
//                 {/* CULTURE - top right */}

//                 {/* Central image - spans middle */}
//                 <div className="flex w-full">
//                     <div className="flex justify-between w-full gap-3 pt-2">
//                         <div className="flex flex-col w-full gap-5 justify-between h-[95%]">
//                             <div className="relative w-full h-full min-h-[400px] md:min-h-[60vh]">
//                                 <Image
//                                     src="/daniels/carlogo.png"
//                                     alt="Automotive scene - carbon fiber accessories for your vehicle"
//                                     fill
//                                     className="object-cover grayscale"
//                                     sizes="(max-width: 768px) 100vw, 50vw"
//                                     priority
//                                 />
//                             </div>

//                             <div className="uppercase text-xs flex font-medium justify-between ">
//                                 <span className="w-[35%]">
//                                     Each piece is built to endure.
//                                 </span>
//                                 <span className="">To perform.</span>
//                                 <span className="">To belong.</span>
//                             </div>
//                         </div>

//                         {/* FUNCTION - bottom right */}

//                         {/* [PHILOSOPHY] - bottom left */}

//                         <div className="flex flex-col justify-end h-[88%]">
//                             <span className="text-5xl md:text-7xl font-extrabold tracking-tight uppercase">
//                                 Function
//                             </span>
//                         </div>
//                     </div>

//                     {/* Bottom copy block */}
//                     <div className="flex flex-col  w-[35%]  justify-between h-[75%]">
//                         <span className="text-5xl md:text-7xl font-extrabold tracking-tight uppercase">
//                             Culture
//                         </span>
//                         {/* Three phrases */}

//                         {/* Main statement */}
//                         <p className="text-sm w-[75%] md:text-sm font-medium">
//                             We design accessories that carry weight — in
//                             structure, material, and meaning.
//                         </p>
//                     </div>
//                 </div>
//             </div>
//             <div ref={container} className="colums-container">
//                 <Column images={[images[0], images[1], images[2]]} y={y} />
//                 <Column images={[images[5], images[4], images[9]]} y={y2} />
//                 <Column images={[images[6], images[3], images[7]]} y={y3} />
//                 <Column images={[images[8], images[2], images[3]]} y={y4} />
//             </div>
//             {
//                 /* <div className="flex flex-col gap-20">
//                 <MainGrid />
//                 <ImageTimeline />
//                 <NewArrivals />
//             </div> */
//             }

//             <MainGrid />
//         </main>
//     );
// };

// const Column = (
//     // @ts-ignore
//     { images, y = 0 }: { images: string[]; y: MotionValue<number> },
// ) => {
//     return (
//         <motion.div style={{ y }} className="column">
//             {images.map((image, index) => (
//                 <div key={index} className="image-container">
//                     <Image
//                         src={`/parallax/${image}`}
//                         alt={image}
//                         fill
//                         className="image grayscale"
//                     />
//                 </div>
//             ))}
//         </motion.div>
//     );
// };
