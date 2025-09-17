import React, { useState } from 'react'
import logo from '../assets/logo1.png'
import { IoIosSearch } from "react-icons/io";
import { MdOutlineAccountCircle } from "react-icons/md";
import { ToastContainer, toast } from 'react-toastify';
import { CiGlobe } from "react-icons/ci";
import { Link } from "react-router-dom";
import img from '../assets/img18.png'
import img1 from '../assets/img19.png'
import img2 from '../assets/img20.png'
import sound from "../Adio/sound.mp3";

const carsData = [
  { id: 1, name: "2025 MUSTANG®", price: "$31,920", img: img },
  { id: 2, name: "2025 RANGER®", price: "$33,350", img: img1 },
  { id: 3, name: "2025 F-150®", price: "$38,810", img: img2 },
  { id: 4, name: "2025 RANGER®", price: "$33,350", img: img1 },
  { id: 5, name: "2025 RANGER®", price: "$33,350", img: img2 },
  { id: 6, name: "2025 RANGER®", price: "$33,350", img: img },
  { id: 2, name: "2025 RANGER®", price: "$33,350", img: img1 },
  { id: 8, name: "2025 RANGER®", price: "$33,350", img: img },
];

const Shop = () => {
  const [cars, setCars] = useState(carsData);

  const playSound = () => {
    new Audio(sound).play();
  };

  const notify = () => toast("Успешная покупка!");

  const handleClick = () => {
    playSound();
    notify();
  };

  const handleSearch = () => {
    const query = prompt("Введите название машины:");
    if (query) {
      const filtered = carsData.filter(car =>
        car.name.toLowerCase().includes(query.toLowerCase())
      );
      if (filtered.length > 0) {
        setCars(filtered);
        toast(`Найдено: ${filtered.length} результат(ов)`);
        playSound();
      } else {
        toast("Ничего не найдено");
      }
    }
  };

  return (
    <div>
      <div className='flex items-center justify-between pl-[20px] pr-[20px] sticky top-0 bg-white h-[70px] border-b-2 border-gray-200 z-50'>
        <button>
          <Link to="/"><img src={logo} alt="logo" className='w-[100px] cursor-pointer' /></Link>
        </button>

        <ul className='flex items-center gap-8 font-medium'>
          <li className='hover:border-b-2 hover:border-black duration-100 transition-all cursor-pointer hover:text-xl'>Shop</li>
          <li className='hover:border-b-2 hover:border-black duration-100 transition-all cursor-pointer hover:text-xl'>Vehicles</li>
          <li className='hover:border-b-2 hover:border-black duration-100 transition-all cursor-pointer hover:text-xl'>Support & Service</li>
        </ul>

        <div className='flex items-center gap-4'>
          <IoIosSearch onClick={handleSearch} className='text-xl text-gray-600 cursor-pointer' />
          <Link to="/login">
            <MdOutlineAccountCircle className='text-xl text-gray-600 cursor-pointer' />
          </Link>
          <Link to="/log">
            <CiGlobe className='text-xl text-gray-600' />
          </Link>
        </div>
      </div>

      <ToastContainer />

      <div className='flex flex-wrap justify-center gap-10 mt-[50px] mb-[50px]'>
        {cars.map(car => (
          <div key={car.id} className='w-[20%] min-w-[250px]'>
            <img src={car.img} alt={car.name} />
            <p className='text-blue-500 pb-[5px] pt-[10px]'>{car.name}</p>
            <hr className='text-gray-400' />
            <p className='pt-[10px]'>Starting At {car.price} <span className='text-blue-500'>¹</span></p>
            <button
              className='bg-blue-500 text-white py-2 px-4 rounded mt-[10px]'
              onClick={handleClick}
            >
              Купить
            </button>
          </div>
        ))}
      </div>

      <div className='flex justify-center mb-[50px]'>
        <button
          className='bg-blue-500 text-white py-2 px-4 rounded mt-[10px]'
          onClick={() => setCars(carsData)}
        >
          Показать все
        </button>
      </div>
    </div>
  )
}

export default Shop