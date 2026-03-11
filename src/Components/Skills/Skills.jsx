import React from 'react'
import html from '../../assets/html-5.png'
import tailwind from '../../assets/images.png'
import javascript from '../../assets/javascript.png'
import Reacts from '../../assets/React-icon.svg.png'
import GitHub from '../../assets/github-6980894_640.webp'
import css from '../../assets/folder_css_icon_161295.webp'
const Skills = () => {
  return (
    // Container
    <div id="Skills" className=' bg-[#08192f] text-gray-300'>
      <div className='max-w-[1000px] mx-auto flex flex-col justify-center p-4 w-full h-full'>
        <div className=''>
        <p className='text-4xl font-bold inline border-b-4 border-pink-600 '>Experience</p>
        <p className='py-4'>//These are the technologies I have worked with.</p>
        </div>
  <div className='w-full grid grid-cols-2 sm:grid-cols-3 gap-4 text-center py-8 '>
      <div className='shadow-md shadow-[#040c16] hover:scale-110 duration-500'>
        <img className='w-20 mx-auto 'src={html} alt="" />
        <p className='my-4'>HTML</p>
      </div>
       <div className='shadow-md shadow-[#040c16] hover:scale-110 duration-500'>
        <img className='w-20 mx-auto 'src={tailwind} alt="" />
        <p className='my-4'>Tailwind css</p>
      </div>
       <div className='shadow-md shadow-[#040c16] hover:scale-110 duration-500'>
        <img className='w-20 mx-auto 'src={javascript} alt="" />
        <p className='my-4'>javascript</p>
      </div>
       <div className='shadow-md shadow-[#040c16] hover:scale-110 duration-500'>
        <img className='w-20 mx-auto 'src={Reacts} alt="" />
        <p className='my-4'>React</p>
      </div>
       <div className='shadow-md shadow-[#040c16] hover:scale-110 duration-500 '>
        <img className='w-20 mx-auto 'src={GitHub} alt="" />
        <p className='my-4'>GitHub</p>
      </div>
       <div className='shadow-md shadow-[#040c16] hover:scale-110 duration-500 '>
        <img className='w-20 mx-auto 'src={css} alt="" />
        <p className='my-4'>CSS</p>
      </div>
      </div>
    </div>
     </div>
  )
}

export default Skills
