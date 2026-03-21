import React from 'react'

const Navbar = () => {
  return (
    <div className='w-[60%] mx-auto absolute top-0 left-0 py-6 right-0 uppercase font-semibold text-black text-sm flex items-center justify-between'>
        <p>About</p>
        <p>Campaign</p>
        <h3 className='text-3xl font-bold'>NT</h3>
        <p>Shop</p>
        <p>Contact</p>
    </div>
  )
}

export default Navbar