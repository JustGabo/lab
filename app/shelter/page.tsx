import React from 'react'
import Hero from './components/hero'
import './style.css'
import ShelterContent from './components/content'

const MainPage = () => {
  return (
    <div className=' min-h-screen w-full'>
        {/* <Hero/> */}
        <ShelterContent/>
    </div>
  )
}

export default MainPage