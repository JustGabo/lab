import React from 'react'
import Image from 'next/image'

const HorizontalImages = () => {

    const images = [
        {
            image: "/nixtio/image-horizontal/first-image-horizontal.png",
        },
        {
            image: "/nixtio/image-horizontal/second-image-horizontal.png",
        },
        {
            image: "/nixtio/image-horizontal/third-image-horizontal.png",
        },
    ]

  return (
    <div className='h-[70vh] bg-[#F6F6F6] w-full flex items-center gap-1'>
        {images.map((image, index) => (
            <div key={index} className='w-[33%] h-full relative'>
                <Image src={image.image} alt={image.image} fill className='object-cover grayscale-100' />
            </div>
        ))}
    </div>
  )
}

export default HorizontalImages