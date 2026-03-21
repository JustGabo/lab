import Image from 'next/image'
import React from 'react'

const SecondLightSection = () => {
  return (
    <div className='bg-black h-screen w-full p-14'>
        <div className='relative w-full h-full'>
            <Image src="/light/two-indoors-lamps.jpg" alt='Two Indoor Lamps' fill className='object-cover grayscale-100'/>
        </div>
    </div>
  )
}

export default SecondLightSection