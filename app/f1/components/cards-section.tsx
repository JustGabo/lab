import React from 'react'
import MonzaTrackSvg from './monza-track-svg'

const cards = [
  {
    title: 'Monaco',
    description: 'The crown jewel of the calendar. A narrow street circuit where precision and courage define every lap, and the slightest error costs everything.',
    imageAlt: 'Monaco Grand Prix',

  },
  {
    title: 'Silverstone',
    description: 'The home of British motorsport and the birthplace of F1. High-speed sweeps and historic significance make it a favourite of drivers and fans alike.',
    imageAlt: 'Silverstone Circuit',

  },
  {
    title: 'Monza',
    description: 'The Temple of Speed. Long straights and minimal downforce push engines to the limit. Where Italian passion and raw velocity meet.',
    imageAlt: 'Monza Circuit',
    svg: <MonzaTrackSvg />,
  },
]

const CardSections = () => {
  return (
    <section className='w-full bg-gray-950 px-8 text-white'>
      {/* Top strip - line + corner labels */}
      <div className='w-full h-[12vh] min-h-[80px] flex flex-col justify-center relative'>
        <div className='w-full border-t border-gray-600' />
        <div className='flex justify-between items-end w-full absolute bottom-4 left-0 right-0'>
          <span className='text-xs md:text-sm font-medium tracking-wider text-gray-400 uppercase'>Formula 1</span>
          <span className='text-xs md:text-sm font-medium tracking-wider text-gray-400 uppercase'>Legendary Circuits</span>
        </div>
      </div>

      <div className='md:px-14 py-16 md:py-24'>
      {/* Header */}
      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 md:mb-16'>
        <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight lg:col-span-5'>
          LEGENDARY CIRCUITS
        </h2>
        <p className='text-gray-300 w-[70%] ml-auto text-sm md:text-base leading-relaxed lg:col-span-6 lg:col-start-7'>
          From street circuits to purpose-built venues, these tracks define the challenge of Formula 1. Each demands a different blend of speed, control, and nerve.
        </p>
      </div>

      {/* Cards */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8'>
        {cards.map((card) => (
          <article
            key={card.title}
            className='group bg-gray-800/80 rounded-sm overflow-hidden border border-gray-700/50 hover:border-gray-600 transition-colors'
            style={{
              clipPath: 'polygon(0 0, calc(100% - 50px) 0, 100% 50px, 100% 100%, 12px 100%, 0 calc(100% - 12px))',
            }}
          >
            {/* Image / graphic area - placeholder for your assets */}
            <div className='aspect-[4/3] bg-gray-800 flex items-center justify-center text-gray-500 text-xs uppercase tracking-wider'>
              {card.imageAlt}
              {card.svg}
            </div>
            <div className='p-6'>
              <h3 className='text-xl font-bold tracking-tight mb-3'>{card.title}</h3>
              <p className='text-gray-300 text-sm leading-relaxed'>{card.description}</p>
            </div>
          </article>
        ))}
      </div>
      </div>

      {/* Bottom strip - line + corner labels */}
      <div className='w-full h-[8vh] flex flex-col border-t border-gray-500 justify-center relative'>
        <div className='flex justify-between items-end w-full'>
          <span className='text-xs  font-medium tracking-wider text-gray-400 uppercase'>Formula 1</span>
          <span className='text-xs  font-medium tracking-wider text-gray-400 uppercase'>Racing Heritage</span>
        </div>
      </div>
    </section>
  )
}

export default CardSections