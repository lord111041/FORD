import React from 'react'
import logo from '../assets/logo1.png'
import logo1 from '../assets/logo2.png'
import logo2 from '../assets/logo3.png'
import logo3 from '../assets/logo4.png'
import { IoIosSearch } from "react-icons/io";
import { MdOutlineAccountCircle } from "react-icons/md";
import { CiGlobe } from "react-icons/ci";
import { Link } from "react-router-dom";

const Card = () => {
     const handleClick = () => {
    const name = prompt("Search:");
  };
  return (
    <div>
      <div className='flex items-center justify-between pl-[20px] pr-[20px] sticky top-0 bg-white h-[70px] border-b-2 border-gray-200 z-50'>
         <button> 
         <Link to="/"><img src={logo} alt="logo" className='w-[100px] cursor-pointer'/> </Link>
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

      <div className='flex'>
          <div className='w-[40%] text-2xl pl-[40px] mt-[10px]'>
            <h1><span className='text-blue-400'>Ford Motor Company</span> — американская автомобильная корпорация, основанная Генри Фордом в 1903 году, <br /> и четвертый в мире производитель автомобилей по общему объему выпуска за историю. Штаб-квартира компании расположена в Дирборне, штат Мичиган. <br /> Ford известен своим вкладом в массовое производство автомобилей, включая знаменитую модель Ford T, <br /> и владеет такими брендами, как Lincoln. 
                История и ключевые достижения
                Основание: </h1>
                <br />
               <p className='mt-[10px]'>Компания была основана 16 июня 1903 года Генри Фордом и его акционерами. 
                "Фордизм":</p> 
                <br />
               <p className='mt-[10px]'>Генри Форд внедрил конвейерную систему и методы массового производства, <br /> которые стали известны как «фордизм», сделав автомобили доступными широким слоям населения. 
                Ford T:</p> 
                <br />
               <p className='mt-[10px]'>Модель Ford T, выпускавшаяся с 1908 по 1927 год, была одной из первых массовых и доступных моделей. 
                Расширение:</p> 
                <br />
               <p className='mt-[10px]'>Компания приобрела бренд Lincoln в 1922 году, а также владела другими брендами, <br /> такими как Volvo, Jaguar и Land Rover, которые были проданы позднее. 
                Присутствие в России:</p> 
                <br />
               <p className='mt-[10px]'>Ford имел сборочный завод в Ленинградской области, а также участвовал <br /> в строительстве Горьковского автомобильного завода в 1930-х годах по лицензии.
                Современная деятельность
                Бренды:</p>
                <br />
               <p className='mt-[10px]'>Ford выпускает легковые и коммерческие автомобили под маркой Ford и элитные автомобили под маркой Lincoln.
                Продукция:</p>
                <br />
                <p className='mt-[10px]'>Компания производит автомобили, грузовики, двигатели, спецтехнику и другую продукцию.
                Конкуренция и положение:</p>
                <br />
               <p className='mt-[10px]'>Ford является одним из крупнейших мировых автопроизводителей, <br /> конкурируя с такими гигантами, как Volkswagen, Toyota и General Motors.</p>

              <a href="https://ru.wikipedia.org/wiki/Ford"><button className='bg-blue-500 text-white py-2 px-4 rounded mt-[50px] mb-[10px]'>Читать больше</button></a> 
          </div>

        <div className=''>
            <img src={logo1} alt="" className='w-[700px] rounded-2xl ml-[160px] mt-[10px] hover:w-[730px] hover:transition-all duration-100'/>
            <img src={logo2} alt="" className='w-[700px] rounded-2xl ml-[160px] mt-[200px] hover:w-[730px] hover:transition-all duration-100'/>
            <img src={logo3} alt="" className='w-[700px] rounded-2xl ml-[160px] mt-[200px] hover:w-[730px] hover:transition-all duration-100'/>
       </div>   

        </div>

     

    </div>
  )
}

export default Card
