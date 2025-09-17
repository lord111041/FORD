import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import img from "../assets/img.png";
import img1 from "../assets/img1.png";
import img2 from "../assets/img3.png";

const AutoSwiper = () => {
  return (
    <div className="">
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
          <img src={img1} alt="slide 2" className="w-full" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={img2} alt="slide 3" className="w-full" />
        </SwiperSlide>
      </Swiper>

      <div className="bg-black text-white pb-[10px]">
        <h3 className="text-lg font-semibold pt-[20px] pl-[20px] pb-[20px]">Ford F-150® for Full-Size Trucks. Super Duty® for Heavy-Duty Trucks. Mustang® for Sporty Cars. Escape® <br />
         for Small SUVs. All ranked #1 among their segments for New-Vehicle Quality by J.D. Power for 2025.*</h3>
         <a href="https://www.ford.com/awards/?intcmp=hp-bb-awards"><button className="bg-white  w-[120px] h-[40px] rounded-[150px] font-medium text-black ml-[20px] hover:bg-black hover:text-white hover:border-2 hover:border-white hover:rounded-2xl hover:transition-all transition-all">Learn More</button></a>
      </div>
    </div>
  );
};

export default AutoSwiper;
