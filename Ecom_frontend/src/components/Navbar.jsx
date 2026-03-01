import React from 'react'
import {assets}from '../assets/assets'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-5 font-medium '>

        <img className='w-36' alt='' src={assets.logo}/>

        <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>

            <NavLink to ='/' className='flex flex-col items-center gap-1'>
                <p>HOME</p>
                <hr className='border-none w-2/4 h-[1.5px] bg-gray-700 hidden'></hr>
            </NavLink>
             <NavLink to ='/collections' className='flex flex-col items-center gap-1'>
                <p>COLLECTIONS</p>
                <hr className='border-none w-2/4 h-[1.5px] bg-gray-700 hidden'></hr>
            </NavLink>
             <NavLink to ='/about' className='flex flex-col items-center gap-1'>
                <p>ABOUT</p>
                <hr className='border-none w-2/4 h-[1.5px] bg-gray-700 hidden'></hr>
            </NavLink>
            <NavLink to ='/contact' className='flex flex-col items-center gap-1'>
                <p>CONTACT</p>
                <hr className='border-none w-2/4 h-[1.5px] bg-gray-700 hidden'></hr>
            </NavLink>
            
        </ul>
    </div>
  )
}

export default Navbar