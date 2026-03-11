import React from 'react'

const About = () => {
    return (
        <div id="About" className='w-full h-screen bg-[#08192f] text-gray-300'>
            <div className='flex flex-col justify-center items-center w-full h-full '>
                <div className='max-w-[1000px] w-full grid grid-cols-2 gap-8'>
                    <div className='sm:text-right pb-8 pl-4'>
                        <p className='text-4xl font-bold inline border-b-4 border-pink-600'>
                            About
                        </p>
                    </div>
                </div>
                <div className='max-w-[1000px] w-full grid sm:grid-cols-2 gap-8 '>
                    <div className='sm:text-right text-4xl font-bold '>
                        <p>Hi,I'm hifza, nice to meet you.Please take a look around.</p>
                    </div>
               
                <div className='pt-2'>
                    <p>I’m Hifza Murtaza, a Frontend Developer passionate about creating modern and responsive websites. I specialize in React, JavaScript, and Tailwind CSS, focusing on clean design and user-friendly experiences.</p>
                </div>
            </div>
         </div>

        </div>
    )
}

export default About
