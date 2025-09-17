import React from 'react'
import img from '../assets/img9.png'
import { MdOutlinePersonSearch } from "react-icons/md";
import { MdSms } from "react-icons/md";
import { IoSearchSharp } from "react-icons/io5";

const Section5 = () => {
  return (
    <div className='pt-[100px] pl-[20px]'>
      <h2 className='text-xl text-gray-700 font-medium'>Buying A Ford</h2>
      <h1 className='text-5xl font-medium'>Get a Quote. Get Keys. Get Going.</h1>

      <div className='mt-[50px] ml-[30px]'>

        <div className='position: absolute'>
        <img src={img} alt="" className='w-[1400px] rounded-2xl'/>          
        </div>

        <div className='position: relative text-white pl-[70px] pt-[90px]'>
        <h1 className='text-7xl font-medium'>Build & Price</h1>
        <h3 className='text-5xl font-medium pb-[20px] pt-[20px]'>Personalize your new vehicle.</h3>
        <a href="https://shop.ford.com/showroom?intcmp=hp-cta-showroom#/"><button className='text-2xl w-[200px] h-[50px] bg-white text-black rounded-2xl'>Build My Ford</button></a>
        </div>
      </div>

      <div className='mt-[150px] flex justify-around mr-[50px]'>

        <a href="https://www.ford.com/dealerships/?intcmp=hp-kba-fd"><div className='w-[400px] border-2 border-gray-300 pr-[20px] h-[250px] pt-[10px] pl-[10px] rounded-2xl hover:bg-blue-700 hover:text-white hover:transition-all transition-all'>
          <MdOutlinePersonSearch size={40}/>
          <h2 className='pb-[5px] pt-[10px] text-2xl font-medium'>Find a Dealer</h2>
          <h3 className='text-lg font-normal'>See the latest vehicles or get service.</h3>
        </div></a>

        <a href="https://www.ford.com/finance/prequalify/?start=apply&?fmccmp=fv-hp-kba-flmc-preQualify"><div className='w-[400px] border-2 border-gray-300 pr-[20px] h-[250px] pt-[10px] pl-[10px] rounded-2xl hover:bg-blue-700 hover:text-white hover:transition-all transition-all'>
          <MdSms size={40}/>
          <h2 className='pb-[5px] pt-[10px] text-2xl font-medium'>Pre-Qualify</h2>
          <h3 className='text-lg font-normal'>Know your budget. Zero credit impact.</h3>
        </div></a>

        <a href="https://shop.ford.com/showroom/?intcmp=hp-kba-showroom-si&linktype=inventory#/"><div className='w-[400px] border-2 border-gray-300 pr-[20px] h-[250px] pt-[10px] pl-[10px] rounded-2xl hover:bg-blue-700 hover:text-white hover:transition-all transition-all'>
          <IoSearchSharp size={40}/>
          <h2 className='pb-[5px] pt-[10px] text-2xl font-medium'>Search Inventory</h2>
          <h3 className='text-lg font-normal'>Find your Ford vehicle.</h3>
        </div></a>

      </div>
    </div>
  )
}

export default Section5
