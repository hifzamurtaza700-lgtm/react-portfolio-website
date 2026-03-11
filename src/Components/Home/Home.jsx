import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";
const Home = () => {
  return (
    <div id="Home" className=' h-screen w-full bg-[#08192f]  '>
      {/* Container */}
      <div className='max-w-[1000px] mx-auto px-8 flex flex-col justify-center h-full'>
        <p className='text-pink-600'>Hi My Name is</p>
        <h1 className='text-4xl font-bold sm:text-7xl text-[#ccd6f6]'>Hifza Murtaza</h1>
        <h2 className='text-4xl font-bold sm:text-7xl text-[#8892b0]'>I Am Frontend Developer </h2>
        <p className='text-[#8892b0] max-w-[700px] py-4'>I build modern, responsive web applications using React and Tailwind CSS.
          Passionate about creating clean, user-friendly interfaces and efficient web solutions.</p>
          <div>
            <button className='text-white  border-2 group flex items-center px-3 py-2 hover:bg-pink-600 hover:border-pink-600'>View Work
              <span className='ml-3 group-hover:rotate-90 duration-300'><FaArrowRightLong /></span>
            </button>
            </div>
      </div>
    </div>
  )
}

export default Home
