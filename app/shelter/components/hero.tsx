import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Second from './second'
import MainText from './main-text'

const Hero = () => {
  return (
    <div className="w-full  bg-transparent text">
      {/* Main Content Section */}
      <div className="w-full bg-transparent lg:h-[120vh] mb-[100vh] flex flex-col gap-[40vh]  mx-auto px-8 md:px-12 lg:px-20 py-16 md:py-24">
        {/* Top Section with Title and Info */}
        <div className="grid z-50  grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12">
          {/* Left: Title and Project Info */}
          <div className="flex z-50 flex-col gap-6">
            {/* Main Title */}
            <div className="flex flex-col">
              <h1
              className="text-6xl h1 md:text-7xl lg:text-[7.5vw] font-serif leading-tight mb-2">
                SHELTER
              </h1>
              <p className="text-2xl h1 md:text-[3vw] leading-none font-serif mb-6">001</p>
              <h2 className="text-4xl text-white md:text-[4.2vw] font-serif leading-tight">
                COLLECTION
              </h2>
            </div>

            {/* Project Info */}
            <div className="flex flex-col md:flex-row gap-8 md:gap-12 text-sm">
              <div className="flex flex-col gap-3">
                <p className="uppercase h1 tracking-wider font-semibold">CATEGORY</p>
                <p className="text-gray-300 h1">FURNITURE & HOME</p>
                <p className="uppercase tracking-wider h1 font-semibold mt-4">DESIGNER</p>
                <p className="text-gray-300 h1">SHELTER STUDIO</p>
              </div>
              <div className="flex flex-col gap-3">
                <p className="uppercase  h1 tracking-wider font-semibold">CREATIVE DIRECTOR</p>
                <p className="text-gray-300 h1">SHELTER TEAM</p>
                <p className="uppercase h1 tracking-wider font-semibold mt-4">PHOTOGRAPHY</p>
                <p className="text-gray-300 h1">SHELTER STUDIO</p>
              </div>
            </div>
          </div>

          {/* Right: Image Preview and Link */}
          <div className="flex flex-col relative">
            <Link 
              href="/collection" 
              className="text-sm uppercase text-white absolute bottom-0 right-3 tracking-wider font-semibold hover:underline transition-all"
            >
              VIEW COLLECTION
            </Link>
          </div>
        </div>

        {/* Description Section */}
        <div className="max-w-4xl z-50 mx-auto mb-12 relative">
          <p className="text-sm md:text-base font- leading-relaxed text-center text-gray-200">
            THIS PROJECT IS A CURATED COLLECTION OF PREMIUM FURNITURE AND HOME ESSENTIALS — 
            A CREATIVE VENTURE BY SHELTER, CELEBRATING THE HONESTY OF QUALITY CRAFTSMANSHIP, 
            MATERIALS AND THE ARTISAN'S HAND. WE BRING TOGETHER THOUGHTFULLY DESIGNED PIECES 
            THAT TRANSFORM SPACES INTO SANCTUARIES OF COMFORT AND STYLE.
          </p>
          <Link 
            href="/story" 
            className="absolute right-0 bottom-0 text-sm uppercase tracking-wider font-semibold hover:underline transition-all"
          >
            WATCH STORY
          </Link>
        </div>
      </div>
      <MainText/>
      {/* <Second/> */}

      {/* Bottom Full-Width Image */}
      <div className='fixed -z-10 w-full h-screen bottom-0'>
      <div className="w-full h-full relative">
        <Image
          src="/shelter/cozy-interior-design-with-orange-armchair-decor.jpg"
          alt="Shelter Interior"
          fill
          className="object-cover"
        />
      </div>
      </div>
    </div>
  )
}

export default Hero