import { MotionValue, motion } from 'framer-motion';
import Image from 'next/image'
import React, { useState } from 'react'

interface GalleryCardProps {
    mousePosition: { x: MotionValue<number>; y: MotionValue<number> };
    handle: string;
    image: string;
}

const GalleryCard = ({mousePosition, handle, image}: GalleryCardProps) => {

    const {x, y} = mousePosition

  return (
    <div style={{clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'}} className='h-[120vh]'>
        <div className='h-full w-full relative'>
            <Image 
            src={image}
            alt={handle}
            fill
            className='object-cover'
            />
        </div>

        <motion.div style={{x, y}} className='h-[20vw] w-[15vw] fixed top-0 rounded-lg '>
            <Image
            src={`/scroll-gallery/${handle}`}
            alt={handle}
            fill
            className='object-cover rounded-2xl'
            />
        </motion.div>
    </div>
  )
}

export default GalleryCard