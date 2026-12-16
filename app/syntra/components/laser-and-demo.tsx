import React, { useEffect, useState } from 'react'

const LaserAndDemo = () => {
  return (
    <div>
        <LaserFlowBoxExample/>
    </div>
  )
}

export default LaserAndDemo



import LaserFlow from './light';
import { useRef } from 'react';

// NOTE: You can also adjust the variables in the shader for super detailed customization

// Basic Usage
<div style={{ height: '500px', position: 'relative', overflow: 'hidden' }}>
  <LaserFlow />
</div>

// Image Example Interactive Reveal Effect
export function LaserFlowBoxExample() {
  const revealImgRef = useRef(null);

  const [mounted, setMounted] = useState(false)

  useEffect(()=>{
    setMounted(true)
  },[])

  return (
    <div 
      style={{ 
        height: '160vh', 
        position: 'relative', 
        overflow: 'hidden',
        backgroundColor: '#060010'
        // backgroundColor: "red"
      }}
    >
      <LaserFlow
        horizontalBeamOffset={0.2}
        verticalBeamOffset={0.0}
        color="#F6A04F"
      />
      
      <div className="transition-all duration-500 delay-200 flex overflow-hidden p-4" style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        height: '45%',
        backgroundColor: '#0B0B0B',
        borderRadius: '10px',
        border: mounted ? '1px solid #684829' : "",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontSize: '2rem',
        zIndex: 6
      }}>
        {/* Your content here */}
        {/* sidebar */}
        {/* <div className='w-[25%] h-full bg-[#0b0e10 border- border-neutral-800 -7 p-3'>
            <div className='flex gap-2 items-center'>
            <div className='w-5 h-5 bg-[#5c61ff] rounded-full blur-md'/>
            <span className='text-sm text-neutral-500 ml-3'>/</span>
            <p className='text-xs text-neutral-400 '>Syntra Core</p>
            </div>
        </div> */}

        {/* main */}
        {/* <main className='w-[75%] h-full border-[0.5px] border-neutral-800 rounded-xl bg-[#0b0e10 bg-[#0B0B0B] bg-[#010002'>

        </main> */}
      </div>
    </div>
  );
}