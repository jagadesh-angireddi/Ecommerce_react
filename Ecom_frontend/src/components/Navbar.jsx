import React from 'react'
import {assets}from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

const Navbar = () => {

    const [visible, setVisible] = useState(false)

  return (
    <div className='flex items-center justify-between py-5 font-medium '>
        <Link to='/'>
            <img className='w-36' alt='' src={assets.logo}/>
        </Link>
        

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
        <div className='flex items-center gap-6'>

            <img src={assets.search_icon} className='w-5 cursor-pointer'></img>
            <div className='group relative'>
                <img src={assets.profile_icon} className='w-5 cursor-pointer'></img>
                <div className='group-hover:block hidden absolute drop-down-menu right-0 pt-4'>
                    <div className='flex flex-col  w-36 gap-2 py-3 px-5 bg-slate-100 text-gray-700'>
                        <p className='cursor-pointer hover:text-black w-full '>My Profile</p>
                        <p className='cursor-pointer hover:text-black'>Orders</p>
                        <p className='cursor-pointer hover:text-black'>Logout</p>
                    </div>                   
                </div>
            </div>
            
                <Link to='/cart' className='relative'>
                    <img src={assets.cart_icon} className='w-5' alt="/"></img>
                    <p className='absolute -right-1.25 -bottom-1.25 w-4 text-center leading-4 bg-black rounded-full text-white aspect-square text-[12px]'>8</p>
                </Link>
                <img onClick={()=>{setVisible(true)}} src={assets.menu_icon} className='sm:hidden w-5 cursor-pointer'alt=''></img>
            

        </div>
        {/*Side bar menu*/}
        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible? 'w-full':'w-0'}`}>
            <div className='flex flex-col text-gray-600'>
                <div onClick={()=>{setVisible(false)}} className='flex items-center gap-4 p-3 hover:cursor-pointer'>
                    <img className='h-4 rotate-180' src={assets.dropdown_icon}></img>
                    <p>Back</p>

                </div>
                <div className='flex flex-col' onClick={()=>setVisible(false)}>
                    <NavLink className='pt-2 pl-6 border-b border-t hover:text-grey-900' to='/'>HOME</NavLink>
                    <NavLink className='pt-2 pl-6 border-b hover:text-grey-900' to='/collections'>COLLECTIONS</NavLink>
                    <NavLink className='pt-2 pl-6 border-b hover:text-grey-900' to='/about'>ABOUT</NavLink>
                    <NavLink className='pt-2 pl-6 border-b hover:text-grey-900' to='/contact'>CONTACT</NavLink>

                </div>
  
            </div>

        </div>
    </div>
  )
}

export default Navbar