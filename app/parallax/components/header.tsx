import Typography from '@/app/components/typography'
import React from 'react'

const Header = () => {
  return (
    <div className='header'>
        <ul>
            <li>Collections</li>
            <li>About</li>
        </ul>

        <Typography className='parallax'>PARALLAX</Typography>

        <ul>
            <li>Search</li>
            <li>Cart</li>
        </ul>
    </div>
  )
}

export default Header