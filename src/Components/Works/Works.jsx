import React from 'react'
import grocery from '../../assets/Screenshot_52.png'
import portfolio from '../../assets/Screenshot_53.png'
const Works = () => {
    return (
        <div id="Work" className='w-full md:h-screen text-gray-300 bg-[#08192f]'>
            <div className='max-w-[1000px] mx-auto flex flex-col justify-center p-4 w-full h-full'>
                <div className='pb-8'>
                    <p className='text-4xl font-bold inline border-b-4 border-pink-600 '>Works</p>
                    <p className='py-4'>//Check out some Of my recent work.</p>
                </div>
                {/* Container */}
                <div className=' grid grid-cols-1 sm:grid-cols-2 gap-10 text-center py-8 '>
                    {/* grid item */}
                    <div
                        style={{"--bg-image": `url(${portfolio})`,
                            backgroundImage: `var(--bg-image)` }}
                        className='shadow-lg shadow-[#040c16] group rounded-md flex justify-center items-center mx-auto container-div'>
                        {/* Hover effect */}
                        <div className='opacity-0 group-hover:opacity-100'>
                            <span className='font-bold text-4xl tracking-wider text-white'>
                                Grocery website
                            </span>
                            <div className='pt-8 text-center'>
                                <a className='text-cener rounded-lg px-4 py-3 m-2 bg-white font-bold text-lg text-gray-700' href="https://rainbow-cannoli-42f048.netlify.app/">
                                    <button>Demo</button>
                                </a>
                                <a className='text-cener rounded-lg px-4 py-3 m-2 bg-white font-bold text-lg text-gray-700' href="">
                                    <button>Code</button>
                                </a>
                            </div>
                        </div>
                    </div>
                     <div
                        style={{"--bg-image": `url(${grocery})`,
                            backgroundImage: `var(--bg-image)` }}
                        className='shadow-lg shadow-[#040c16] group rounded-md flex justify-center items-center mx-auto container-div'>
                        {/* Hover effect */}
                        <div className='opacity-0 group-hover:opacity-100'>
                            <span className='font-bold text-4xl tracking-wider text-white'>
                                Grocery website
                            </span>
                            <div className='pt-8 text-center'>
                                <a className='text-cener rounded-lg px-4 py-3 m-2 bg-white font-bold text-lg text-gray-700' href="https://magnificent-genie-1ecf7a.netlify.app/">
                                    <button>Demo</button>
                                </a>
                                <a className='text-cener rounded-lg px-4 py-3 m-2 bg-white font-bold text-lg text-gray-700' href="https://github.com/hifzamurtaza700-lgtm/grocery-website.git">
                                    <button>Code</button>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Works
