import React from 'react'
import logo from '../assets/logo1.png'
import { IoIosSearch } from "react-icons/io";
import { MdOutlineAccountCircle } from "react-icons/md";
import { CiGlobe } from "react-icons/ci";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';

const Header = () => {

const notify = () => toast("Вы уже здесь ");

const A = () => {
  notify()
}

  return (
      <div>
    <div className='flex items-center justify-between pl-[20px] pr-[20px] sticky top-0 bg-white h-[70px] border-b-2 border-gray-200 z-50'>
      <button> 
        <img src={logo} alt="logo" onClick={A} className='w-[100px] cursor-pointer'/> 
      </button>

      <ul className='flex items-center gap-8 font-medium'>
      <Link to="/shop"><li className='hover:border-b-2 hover:border-black duration-100 transition-all cursor-pointer hover:text-xl'>Shop</li></Link>
        <li className='hover:border-b-2 hover:border-black duration-100 transition-all cursor-pointer hover:text-xl'>Vehicles</li>
        <li className='hover:border-b-2 hover:border-black duration-100 transition-all cursor-pointer hover:text-xl'>Support & Service</li>
      </ul>

      <div className='flex items-center gap-4'>
        
        <Link to="/login">
          <MdOutlineAccountCircle className='text-xl text-gray-600 cursor-pointer'/>
        </Link>

      <Link to="/log">
        <CiGlobe className='text-xl text-gray-600'/>
      </Link>
      </div>              
    </div>
    <ToastContainer />
    </div>
  )
}

export default Header
