import React from 'react'

const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
]

const Navbar = () => {
  return (
    <div className='w-full h-[10vh] relative text-white px-5 flex justify-between items-center'>
            <div className="absolute top-0 left-0 w-full h-full bg-black/25 z-10 pointer-events-none"/>
        <h3 className='w-1/3 z-20 font-bold fontmo'>NP</h3>

        <ul className='flex items-center justify-center w-1/3 z-20 text-sm text-neutral-300 gap-10'>
            {NAV_LINKS.map((link) => (
                <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                </li>
            ))}
        </ul>

        <div className='text-xs flex justify-end w-1/3 z-20'>
            <a href="#" className='text-white px-4 py-2 rounded-md'>Get started</a>
            <a href="#" className='bg-neutral-300 text-black font-medium px-4 py-2 rounded-md'>Start for free</a>
        </div>
    </div>
  )
}

export default Navbar