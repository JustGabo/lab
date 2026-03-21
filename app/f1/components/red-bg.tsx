import React from 'react'
import F1Lines2 from './svg-line2'

const RedBg = () => {
  return (
    <div className='w-full min-h-screen overflow-hidden bg-[#7F090A] relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 px-8 md:px-12 lg:px-8 py-16 md:py-20'>
      {/* Main text block - upper left */}
      <div className='w-full md:max-w-[85%] md:self-start'>
        <p className='text-white text-lg md:text-xl leading-relaxed text-left'>
          Formula 1 is the pinnacle of motorsport — where precision engineering, 
          relentless speed, and human skill converge. Every race is a test of 
          control, strategy, and courage, with drivers and teams pushing the 
          limits on the world&apos;s most demanding circuits.
        </p>
      </div>

      {/* Right side - two stacked text blocks (lower right) */}
      <div className='w-[85%] md:justify-self-end md:self-end flex flex-col gap-8 md:gap-10'>
        <p className='text-white w-[50%] text-sm md:text-base leading-relaxed text-left'>
          The goal is simple: to capture the raw energy, the bold ambition, 
          and the modern spirit that define racing at its finest.
        </p>
        <p className='text-white w-[50%] ml-auto text-sm md:text-base leading-relaxed text-left'>
          Every lap is intentional — engineered for control, stability, 
          and relentless momentum at the limit.
        </p>
      </div>

      <div className='w-full h-[85vh] absolute top-[40%] -left-[30vw]'>
        <F1Lines2/>
      </div>
    </div>
  )
}

export default RedBg