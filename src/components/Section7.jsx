import React from 'react'
import img from '../assets/img13.png'
import img1 from '../assets/img14.png'
import img2 from '../assets/img15.png'
import img3 from '../assets/img16.png'
import { Mail } from "lucide-react";
import { ChevronRight } from "lucide-react";
import {
  FaFacebookF,
  FaTiktok,
  FaInstagram,
  FaYoutube,
  FaGlobe,
  FaThreads
} from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";

const Section7 = () => {
  return (
    <div>
        <div className='pl-[20px] pt-[100px]'>
       <h2 className='text-2xl text-gray-700'>Vehicle Spotlight</h2>
      <h1 className='text-4xl'>Picture Yourself in One</h1>           
        </div>

        <div className='flex justify-around pt-[50px] pb-[100px]'>
                <div>
                    <img src={img} alt="" className='w-[700px] h-[750px] rounded-2xl hover:scale-105 transition-all hover:transition-all'/>
                </div>

                <div>
                    <div>
                        <img src={img1} alt="" className='w-[740px] rounded-2xl hover:scale-105 transition-all hover:transition-all'/>               
                    </div>

                    <div className='flex gap-[30px] justify-evenly pt-[10px]'>
                        <img src={img2} alt="" className='w-[360px] rounded-2xl hover:scale-105 transition-all hover:transition-all'/>
                        <img src={img3} alt="" className='w-[360px] pr-[10px] rounded-2xl hover:scale-105 transition-all hover:transition-all'/>
                    </div>
                </div>    
        </div>

          <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between p-6 bg-gray-100 rounded-2xl shadow transition-transform duration-300 hover:bg-blue-500 hover:text-white hover:scale-105 hover:shadow-lg cursor-pointer">
          <div className="flex items-center space-x-4">
            <Mail className="w-10 h-10" />
            <div>
              <h2 className="text-xl font-semibold"><a href="https://www.ford.com/#$getupdates/">Send Me Updates</a></h2>
              <p>
                Get the latest on our newest vehicles, offers, product updates and more.
              </p>
            </div>
          </div>

          <div className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow">
            <ChevronRight className="w-4 h-4 text-black" />
          </div>
        </div>
      </div>
    </div>

    <footer className="bg-gray-100 text-gray-600 text-sm mt-[-550px]">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start border-t border-b border-gray-300 py-6">
          <div className="flex items-center space-x-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className="w-6 h-6 text-blue-900"
            >
              <path d="M4 4h16v16H4z" />
              <path d="M4 4l8 8 8-8" />
            </svg>
            <span>Get Updates</span>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <p className="font-semibold mb-3">Follow Ford</p>
            <div className="flex space-x-5 text-xl text-blue-900">
              <FaFacebookF />
              <FaTiktok />
              <FaXTwitter />
              <FaYoutube />
              <FaInstagram />
              <FaThreads />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-b border-gray-300 py-6">
          <div className="flex items-center space-x-3 mb-6 md:mb-0">
            <FaGlobe className="text-blue-900 text-xl" />
            <span>Change Language</span>
          </div>

          <img
            src="https://upload.wikimedia.org/wikipedia/commons/3/3e/Ford_logo_flat.svg"
            alt="Ford Logo"
            className="h-8"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-xs mt-6 text-gray-500">
          <span>© 2025 Ford Motor Company</span>
          <span>Site Map</span>
          <span>Site Feedback</span>
          <span>Glossary</span>
          <span>Contact Us</span>
          <span>Accessibility</span>
          <span>Terms & Conditions</span>
          <span>Privacy Notice</span>
          <span>Cookie Settings</span>
          <span>Your Privacy Choices</span>
          <span>Interest Based Ads</span>
          <span>Third-Party Trademarks</span>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Section7
