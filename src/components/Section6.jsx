import React, { useState } from 'react'
import img from '../assets/img10.png'
import img1 from '../assets/img11.png'
import img2 from '../assets/img12.png'

const Login = () => {
  const images = [img, img1, img2] 
  const [index, setIndex] = useState(0)

  const changeImage = () => {
    setIndex((prev) => (prev + 1) % images.length)
  }

  return (
    <div className='pl-[60px] pt-[100px] flex justify-between pr-[30px]'>

      <div className='pt-[250px]'>
        <h1 className='text-5xl'>The Ford Owner Experience</h1>
        <p 
          onClick={changeImage} 
          className='cursor-pointer text-2xl pb-[10px] pt-[10px] hover:text-blue-500 transition-all'
        >
          Ford Mobile Service
        </p>
        <p 
          onClick={changeImage} 
          className='cursor-pointer text-2xl pb-[10px] hover:text-blue-500 transition-all'
        >
          Ford Pickup & Delivery
        </p>
        <p 
          onClick={changeImage} 
          className='cursor-pointer text-2xl pb-[10px] hover:text-blue-500 transition-all'
        >
          FordPass® Rewards
        </p>
        <a href="https://www.ford.com/owner-benefits/?intcmp=hp-cta-ownerBenefits"><button className='bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600'>See Owner Benefits</button></a>
      </div>

      <div>
        <img src={images[index]} alt="Ford" className='rounded-2xl shadow-lg'/>
      </div>
    </div>
  )
}

export default Login
