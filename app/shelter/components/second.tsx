import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Second = () => {
  return (
    <div className='bg-[#E6C7A8] w-full min-h-screen flex flex-col items-center pb-16'>
      <div className="w-full  mx-auto px-8 md:px-12 py-16 md:pt-0 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Section: Image */}
          <div className="w-full h-[60vh] md:h-[80vh] lg:h-[70vh] relative">
            <Image
              src="/shelter/realistic-modern-interior-design.jpg"
              alt="Modern Interior Design"
              fill
              className="object-cover rounded-lg"
            />
          </div>

          {/* Right Section: Text Content */}
          <div className="flex flex-col gap-4">
            {/* Top Line */}
            <p className="text-sm font-semibold text-gray-700">
              Elegance • Timeless
            </p>

            {/* Main Heading */}
            <div className="flex flex-col">
              <h1 className="text-5xl text-[#4E1006] font-bold leading-tight">
                Modern Style
              </h1>
              <h2 className="text-4xl text-[#44200F] font-bold leading-tight">
                Timeless Charm
              </h2>
            </div>

            {/* Body Text */}
            <p className="text-sm font-medium leading-relaxed text-gray-700 max-w-lg">
              Discover Shelter's 2024 preview, featuring sofas, chairs, and armchairs embodying diverse lifestyle concepts, alongside striking tables, coffee tables, and sideboards.
            </p>

            {/* Call-to-Action Button */}
            <Link
              href="/about"
              className="inline-flex items-center justify-center w-fit px-8 py-3 bg-[#111111] text-white rounded-lg font-medium text-xs hover:bg-[#2a2a2a] transition-colors"
            >
              About Us →
            </Link>
          </div>
        </div>
      </div>
      
      <div className="w-full  py-16 md:py-4">
        <div className="w-full mx-auto  px-8 md:px-12 ">
          <div className="flex flex-col lg:flex-row  items-start justify-between gap-8">
            <div className="flex flex-col w-[50%]">
              <h2 className="text-6xl md:text-5xl font-bold text-[#111111] leading-tight">
                Explore Our Proudly
              </h2>
              <h2 className="text-6xl md:text-5xl font-bold text-[#111111] leading-tight">
                Collection
              </h2>
            </div>

            <div className="flex flex-col items-end  gap-6 w-full lg:w-[40%]">
              <Link
                href="/shelter/collection"
                className="inline-flex items-center justify-center px-8 py-3 bg-[#111111] text-white rounded-lg font-medium text-xs hover:bg-[#2a2a2a] transition-colors"
              >
                View More →
              </Link>
              <p className="text-sm text-gray-600 w-[80%] font-medium text-right lg:text-right">
                Shelter will showcase its vision of premium furniture, interior design trends, and innovative living at Salone del Mobile.Milano 2024.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Second