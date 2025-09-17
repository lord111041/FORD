import React from 'react'
import img from '../assets/img4.png'
import img1 from '../assets/img5.png'
import AOS from 'aos';
import 'aos/dist/aos.css';
AOS.init();

const footer = () => {
  return (
    <div className='bg-black pl-[20px] pt-[70px] pb-[100px]'>
      <h3 className='text-xl font-medium text-white pb-[10px]'>Explore All Vehicles</h3>
      <h1 className='text-4xl font-bold text-white'>Find Your Ford</h1>

      <div className='flex gap-[50px] pt-[50px]'>

        <div className='position-relative'>
         <img src={img} alt="" className='w-[600px] rounded-2xl'/>    
         <div className='position-absolute text-white mt-[-130px] ml-[20px] flex-col'>
          <h2 className='text-3xl font-medium'>Swaggers Hard. Hustles Harder.</h2>
          <a href="https://www.ford.com/trucks/f150/models/?intcmp=hp-cta-vhp-lobo"><button className=' text-xl w-[200px] h-[30px] border-white border-2 rounded-2xl mt-[10px] mb-[10px]'>Go to F-150® Lobo</button></a>
          <p className='border-b-2 border-white'>Vehicle Details</p>           
         </div>
     
        </div>

        <div className='position-relative'>
          <img src={img1} alt="" className='w-[800px] rounded-2xl h-[336px]'/>      
          <div className='position-absolute text-white mt-[-130px] ml-[20px] flex-col'>
          <h2 className='text-3xl font-medium'>All New, For All New Memories</h2>
          <a href="https://www.ford.com/suvs/expedition/?gnav=header-suvs-vhp?intcmp=hp-cta-vhp-expedition"><button className=' text-xl w-[200px] h-[30px] border-white border-2 rounded-2xl mt-[10px] mb-[10px]'>Go to Expedition</button></a>
          <p className='border-b-2 border-white'>Vehicle Details</p>           
         </div>    
        </div>
      </div>

    </div>
  )
}

export default footer
