import React, { useState } from 'react'
import logo from '../assets/logo1.png'
import { IoIosSearch } from "react-icons/io";
import { MdOutlineAccountCircle } from "react-icons/md";
import { CiGlobe } from "react-icons/ci";
import { Link } from "react-router-dom";
import img from '../assets/img17.png' 
import sound from "../Adio/sound.mp3";
import { ToastContainer, toast } from 'react-toastify';
import { auth, provider } from "../firebase"; 
import { signInWithPopup, signOut } from "firebase/auth";

const Login = () => {
  const [user, setUser] = useState(null);

  const playSound = () => {
    new Audio(sound).play();
  };

  const handleClick = () => {
    toast("Регистрация прошла успешно!");
    playSound();
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };

  const notify = () => toast("Вы уже здесь");

  const K = () => {
    notify()
  }

  // Вход через Google
  const handleGoogleLogin = () => {
    signInWithPopup(auth, provider)
      .then((result) => {
        const user = result.user;
        toast.success(`Добро пожаловать, ${user.displayName}!`);
        playSound();
        setUser(user);
      })
      .catch((error) => {
        console.error("Ошибка при входе:", error);
        toast.error("Ошибка при входе через Google");
      });
  };

  // Выход
  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.info("Вы вышли из аккаунта");
      setUser(null);
      console.log("Пользователь вышел");
    } catch (error) {
      console.error("Ошибка при выходе:", error);
      toast.error("Ошибка выхода");
    }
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
            <CiGlobe onClick={K} className='text-xl text-gray-600'/>
          </Link>
        </div>
      </div>

      <div className='flex justify-around items-center'>
        <div className='pl-[40px]'>
          <ToastContainer />
          <img src={img} alt="" className='h-[140px] mt-[150px] ml-[-40px]'/>
          <a href="" className='w-[143px]'><p className='hover:border-b-2 hover:border-black w-[143px] transition-all'>выберите картинку</p></a>

          {user ? (
            <>
              <h2 className="text-green-600 text-2xl mt-4">Вы вошли как {user.displayName}</h2>
              <button onClick={handleLogout} className='bg-gray-500 text-white py-2 px-4 rounded mt-[20px] hover:bg-gray-600 transition mr-[20px]'>Выйти</button>
            </>
          ) : (
            <>
              <button 
                onClick={handleGoogleLogin} 
                className='bg-red-500 text-white py-2 px-4 rounded mt-[30px] hover:bg-red-600 transition mr-[20px]'
              >Google</button>

            </>
          )}

          <p className='w-[400px] pt-[20px]'>Нажимая на кнопку "Регистрация", вы соглашаетесь с нашими Условиями использования и Политикой конфиденциальности.</p>
        </div>

        <div>
          <img src={logo} alt="" className='w-[500px] animate-[updown_2s_ease-in-out_infinite]'/>
        </div>         
      </div>
    </div>
  )
}

export default Login;
