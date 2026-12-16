"use client";
import React, { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { motion } from "r3f-motion";
import { OrbitControls } from "@react-three/drei";
import { MotionValue, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";

export default function index() {
    const container = useRef(null);

    const {scrollYProgress} = useScroll({
        target: container,
        offset: ["start start", "end end"],
    })

    const scrollProgress = useTransform(scrollYProgress, [0, 1], [0, 5])
    const smoothProgress = useSpring(scrollProgress, {
        damping: 20,
    })

    return (
        <div ref={container} className="w-full bg-neutral-900 h-[500vh]">
            <div className="w-full h-screen sticky top-0">
                <Canvas>
                    <Cube progress={smoothProgress} />
                    <OrbitControls enableZoom={false} enablePan={false} />
                    <ambientLight intensity={2} />
                    <directionalLight position={[2, 2, 2]} intensity={2} />
                </Canvas>
            </div>
        </div>
    );
}

function Cube({progress}: {progress: MotionValue<number>}) {
    const mesh = useRef<React.ComponentRef<typeof motion.mesh>>(null);
    const options = {
        damping: 20,
    }
    const mouse = {
        x: useSpring(useMotionValue(0), options),
        y: useSpring(useMotionValue(0), options),
    }

    const handleMouseMove = (e: MouseEvent) => {
        const {innerWidth, innerHeight} = window
        const {clientX, clientY} = e
        const x  = -0.5 +(clientX / innerWidth)
        const y = -0.5 +(clientY / innerHeight)
        mouse.x.set(x)
        mouse.y.set(y)
    }

    useEffect(()=>{
        window.addEventListener("mousemove", handleMouseMove)

        return ()=> window.removeEventListener("mousemove", handleMouseMove)
    },[])

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.x = progress.get()
            mesh.current.rotation.y = progress.get()
            // mesh.current.rotation.x = mouse.y.get()
            // mesh.current.rotation.y = mouse.x.get()
            // mesh.current.rotation.x += delta * 0.25;
            // mesh.current.rotation.y += delta * 0.2;
        }
    });

    return (
        <motion.mesh ref={mesh}>
            <boxGeometry args={[2.5, 2.5, 2.5]} />
            <meshStandardMaterial color="#1a2f57" />
        </motion.mesh>
    );
}

// "use client";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls, useTexture } from "@react-three/drei";
// import React, { useEffect, useRef } from "react";
// import {
//     MotionValue,
//     useMotionValue,
//     useScroll,
//     useSpring,
//     useTransform,
// } from "framer-motion";
// import { motion } from "r3f-motion";

// export default function index() {
//     const mainContainer = useRef(null);

//     const { scrollYProgress } = useScroll({
//         target: mainContainer,
//         offset: ["start start", "end end"],
//     });

//     const progress = useTransform(scrollYProgress, [0, 1], [0, 5]);
//     const smoothProgress = useSpring(progress, {
//         damping: 20,
//     });

//     return (
//         <div ref={mainContainer} className="w-full h-[500vh]">
//             <div className="w-full h-screen sticky top-0">
//                 <Canvas>
//                     <OrbitControls enableZoom={false} enablePan={false} />
//                     <ambientLight intensity={2} />
//                     <Cube progress={smoothProgress} />
//                     <directionalLight position={[2, 1, 1]} intensity={2} />
//                 </Canvas>
//             </div>
//         </div>
//     );
// }

// function Cube({ progress }: { progress: MotionValue<number> }) {
//     const mesh = useRef<React.ComponentRef<typeof motion.mesh>>(null);
//     const options = {
//         damping: 20,
//     };
//     const mouse = {
//         x: useSpring(useMotionValue(0), options),
//         y: useSpring(useMotionValue(0), options),
//     };

//     const manageMouseMove = (e: MouseEvent) => {
//         const { innerWidth, innerHeight } = window;
//         const { clientX, clientY } = e;
//         const x = -0.5 + clientX / innerWidth;
//         const y = -0.5 + clientY / innerHeight;
//         mouse.x.set(x);
//         mouse.y.set(y);
//     };

//     useEffect(() => {
//         window.addEventListener("mousemove", manageMouseMove);
//         return () => window.removeEventListener("mousemove", manageMouseMove);
//     }, []);

//     // r3f-motion only uses rotateX/rotateY as initial values; sync MotionValues to mesh every frame
//     useFrame(() => {
//         if (!mesh.current) return;
//         // mesh.current.rotation.x = mouse.y.get();
//         // mesh.current.rotation.y = mouse.x.get();
//         mesh.current.rotation.x = progress.get();
//         mesh.current.rotation.y = progress.get();
//     });

//     const textre_1 = useTexture("/parallax/mainProducts/cinese.png");

//     return (
//         <motion.mesh ref={mesh}>
//             <boxGeometry args={[2.5, 2.5, 2.5]} />
//             <meshStandardMaterial map={textre_1} />
//         </motion.mesh>
//     );
// }
