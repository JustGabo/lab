import React from 'react'
import Typography from './typography'

const Header = () => {
  return (
    <div className='w-full h-[10%] flex justify-between items-center'>
        <Typography variant='h1' weight='bold' className='text-black'>K</Typography>
        <Typography variant='small'  weight='medium'>
          <a href="mailto:ovallegabriel123@gmail.com" className="hover:underline text-neutral-500">Get in touch</a>
        </Typography>
    </div>
  )
}
export default Header