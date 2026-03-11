import React from 'react'
import download from '../../assets/download.png'
import { IoMdMenu } from "react-icons/io";
import { useState } from 'react';
import { FiX } from "react-icons/fi";
import { FaLinkedin, } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { MdOutlineMailOutline } from "react-icons/md";
import { BsFillPersonLinesFill } from "react-icons/bs";
import { Link } from 'react-scroll';
const Navbar = () => {
    const [nav, setNav] = useState(false)
    const handleClick = () => setNav(!nav)
    return (
        <header className=' fixed w-full  h-[14vh] flex items-center justify-between px-20 py-5 text-gray-300 bg-[#08192f] '>
            {/* Logo*/}
            <div>
                <h1 className='text-3xl text-pink-600 font-bold'>HM</h1>
            </div>
            {/* Menu */}
            <ul className='hidden flex  md:flex gap-5 cursor-pointer '>
                <li>
                    <Link
                        activeClass="active" 
                        to="Home" smooth={true} duration={500} >Home
                        </Link>
                </li>
                <li>   <Link
                        activeClass="active"
                        to="About" smooth={true} duration={500} >About
                        </Link></li>
                <li>   <Link
                        activeClass="active"
                        to="Skills" smooth={true} duration={500} >Skills
                        </Link></li>
                <li>   <Link
                        activeClass="active"
                        to="Work" smooth={true} duration={500} >Work
                        </Link></li>
                <li>   <Link
                        activeClass="active"
                        to="Contact" smooth={true} duration={500} >Contact
                        </Link></li>
            </ul>
            {/* Hamburger */}
            <div onClick={handleClick} className='md:hidden  z-10 '>
                {!nav ? <IoMdMenu /> : <FiX />}
            </div>
            {/* Mobile Menu */}
            <ul className={!nav ? 'hidden' : ' absolute h-screen w-full top-0 left-0 bg-[#08192f]  flex flex-col items-center justify-center '}>
                <li className='py-6 text-4xl'>
                    <Link
                        activeClass="active" onClick={handleClick}
                        to="Home" smooth={true} duration={500} >Home
                        </Link></li>
                <li className='py-6 text-4xl'><Link
                        activeClass="active" onClick={handleClick}
                        to="About" smooth={true} duration={500} >About
                        </Link></li>
                <li className='py-6 text-4xl'> <Link
                        activeClass="active" onClick={handleClick}
                        to="Skills" smooth={true} duration={500} >Skills
                        </Link></li>
                <li className='py-6 text-4xl'><Link
                        activeClass="active" onClick={handleClick}
                        to="Work" smooth={true} duration={500} >Work
                        </Link></li>
                <li className='py-6 text-4xl'><Link
                        activeClass="active" onClick={handleClick}
                        to="Contact" smooth={true} duration={500} >Contact
                        </Link></li>
            </ul>
            {/* Social Icons */}
            <div className=' fixed hidden md:flex flex-col absolute left-0 top-[35%] z-10 '>
                <ul>
                    <li className='flex items-center justify-between w-[160px] h-[50px] ml-[-90px] hover:ml-[10px] bg-blue-600 px-2'>
                        <a className='flex items-center justify-between w-full text-gray-300' href="/">Linkden <FaLinkedin size={30} /></a>
                    </li>
                    <li className='flex items-center justify-between w-[160px] h-[50px] ml-[-90px] hover:ml-[10px] bg-[#08192f] px-2 '>
                        <a className='flex items-center justify-between w-full text-gray-300' href="/">GitHub <FaGithub size={30} /></a>
                    </li>
                    <li className='flex items-center justify-between w-[160px] h-[50px] ml-[-90px] hover:ml-[10px] bg-[#6fc2b0]  px-2'>
                        <a className='flex items-center justify-between w-full text-gray-300 ' href="/">Email <MdOutlineMailOutline size={30} /></a>
                    </li>
                    <li className='flex items-center justify-between w-[160px] h-[50px] ml-[-90px] hover:ml-[10px] bg-[#565f69]  px-2'>
                        <a className='flex items-center justify-between w-full text-gray-300' href="/">Resume <BsFillPersonLinesFill size={30} /></a>
                    </li>
                </ul>
            </div>
        </header>
    )
}

export default Navbar
