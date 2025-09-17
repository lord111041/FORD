import React from 'react'
import img from '../assets/img6.png'


const Section3 = () => {
  return (
    <div className='bg-white flex mt-[20px]'>

        <div>
         <img src={img} alt="" className='w-[700px] ml-[20px] mt-[20px] h-[400px] object-cover rounded-2xl' />
         <p className=' text-white border-b-2border-white mt-[-30px] pl-[30px]'>Vehicle Details</p>            
        </div>

      <div className='mt-[50px] pl-[70px]'>
        <h2 className='text-2xl font-medium pb-[10px]'>Don't Miss up to $7,500 Federal Tax Credit</h2>
        <h3 className='text-xl pb-[50px]'>On select 2025 Ford F-150® Lightning® trucks, ends 9/30/2025.* </h3>
        <a href="https://www.ford.com/trucks/f150-lightning/?intcmp=hp-tax-cta-vhp"><button className=' text-2xl w-[300px] border-2 border-blue-500 rounded-2xl text-blue-500 hover:bg-black hover:text-white hover:border-2 hover:border-white hover:rounded-2xl hover:transition-all transition-all'>Explore F-150 Lightning®</button></a>
      </div>

    </div>
  )
}

export default Section3
