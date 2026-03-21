import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useScroll, useTransform } from "framer-motion";
import { MotionValue } from "framer-motion";
import { motion } from "r3f-motion";

export default function Earth() {
    const scene = useRef(null);

    const { scrollYProgress } = useScroll({
        target: scene,
        offset: ["start end", "end start"],
    });

    // Convertir 0–1 a 0–2π para una rotación completa en radianes
    const rotationY = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 2]);

    return (
        <Canvas ref={scene}>
            <ambientLight intensity={0.1} />
            <directionalLight position={[1, 0, .25]} intensity={3.5} />
            <EarthMesh rotationY={rotationY} />
        </Canvas>
    );
}

function EarthMesh({ rotationY }: { rotationY: MotionValue<number> }) {
    const mesh = useRef<React.ComponentRef<typeof motion.mesh>>(null);
    const texture = useTexture('/earth-scroll/mp.png');

    useFrame(() => {
        if (mesh.current) {
            mesh.current.rotation.y = rotationY.get();
        }
    });

    return (
        <motion.mesh ref={mesh} scale={2.5}>
            <sphereGeometry args={[1, 64, 64]} />
            <meshStandardMaterial map={texture}/>
        </motion.mesh>
    );
}
