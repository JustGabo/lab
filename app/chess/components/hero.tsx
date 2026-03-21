import Image from 'next/image'
import React from 'react'

const Hero = () => {
  return (
    <div className='w-full h-screen  flex flex-col justify-end bg-white relative'>
      <div className='flex items-center justify-center gap-3 w-full absolute top-10 left-0'>
        <div className='w-[300px] h-[1px] bg-[#111]'/>
        <p className='text-2xl font-extrabold uppercase text-[#111]'>Chess to magic</p>
        <div className='w-[300px] h-[1px] bg-[#111]'/>
      </div>
      <div className='w-[80vw] mx-auto h-[80vh] relative top-0 left-0'>
            <Image src='/chess/chessboard.png' alt='chess-hero' fill className='object-cover' />
        </div>
    </div>
  )
}

export default Hero