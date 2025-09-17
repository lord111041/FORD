import React from 'react'
import img from '../assets/img7.png'
import img1 from '../assets/img8.png'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Section4 = () => {
  return (
    <div className='pt-[100px] pl-[30px]'>
      <h3 className='text-2xl font-medium text-gray-800'>Technology</h3>
      <h1 className='text-3xl font-medium'>Create Your Perfect Drive</h1>

    <div className='flex'>

      <div className='w-[370px] pt-[60px]'>
        <h2 className='text-2xl font-medium pb-[5px] hover:text-blue-500  hover:transition-all transition-all'>BlueCruise™</h2>
        <hr />
        <h3 className='text-[17px] pt-[5px]'>Experience the magic of hands-free <br /> highway driving on 97% of controlled <br /> access highways in the U.S. and Canada. <br /> 127</h3>
      </div>

      <div className='w-[370px] pt-[60px]'>
        <h2 className='text-2xl font-medium pb-[5px] hover:text-blue-500  hover:transition-all transition-all'>WI-FI®, Apps, and Maps</h2>
        <hr />
        <h3 className='text-[17px] pt-[5px]'>The available Ford Connectivity Package <br /> 24includes a WI-FI hotspot*, in-vehicle <br /> karaoke, connected navigation, media <br /> streaming and voice assistance. <br /> 127</h3>
      </div>

      <div className='w-[370px] pt-[60px]'>
        <h2 className='text-2xl font-medium pb-[5px] hover:text-blue-500  hover:transition-all transition-all'>Ford Co-Pilot360® Technology</h2>
        <hr />
        <h3 className='text-[17px] pt-[5px]'>Available tech features designed with <br /> one thing in mind–helping you feel in <br /> control behind the wheel.* <br /> 127</h3>
      </div>
    </div>

    <div className='ml-[-40px] mt-[30px]'>
             <Swiper
                modules={[Autoplay, Pagination]}
                spaceBetween={30}
                slidesPerView={1}
                loop={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                pagination={{ clickable: true }}
              >
                <SwiperSlide>
                  <img src={img} alt="slide 2" className="w-full" />
                </SwiperSlide>
                <SwiperSlide>
                  <img src={img1} alt="slide 3" className="w-full" />
                </SwiperSlide>
              </Swiper>

              <a href="https://www.ford.com/support/category/technology?fmccmp=fv-hp-cta-flmo-technology"><button className='text-xl w-[200px] border-2 border-blue-500 rounded-2xl text-blue-500 mt-[50px] ml-[50px] hover:bg-black hover:text-white hover:border-2 hover:border-white hover:rounded-2xl hover:transition-all transition-all'>Get Connected</button></a>
    </div>

    </div>
  )
}

export default Section4
