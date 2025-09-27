import React from 'react'
import { logo_dark } from '../assets/assets'

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden' id='Footer'>
      <div className='container mx-auto flex flex-col md:flex-row justify-between items-start'>
        <div className='w-full md:w-1/3 mb-4 md:mb-0 text-gray-400'>
          <img src={logo_dark} alt="" />
          <p className='mt-4'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolores, neque. Sit, ex velit est eius voluptas dolorem minus magnam maxime?</p>
        </div>

        <div className='w-full md:w-1/5 mb-4 md:mb-0 text-gray-400'>
          <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
          <ul>
            <li className='hover:text-white'><a href="#Header">Home</a></li>
            <li className='hover:text-white'><a href="#About">About Us</a></li>
            <li className='hover:text-white'><a href="#Contact">Contact Us</a></li>
            <li className='hover:text-white'><a href="#Privacy-policy">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
          <p className='text-gray-400 mb-4 max-w-80'>The latest news, article, and resources, sent to your inbox weekly</p>
          <div className='flex gap-2'>
            <input type="Email" placeholder='Type you email: ' className='p-2 rounded bg-gray-700 text-gray-400 border border-gray-600 focus:outline-none w-full md:w-auto'/>
            <button className='py-2 px-4 rounded bg-blue-500 text-white'>Subscribe</button>
          </div>
        </div>
      </div>

      <hr className='border-t border-gray-700 mt-12 mb-4'/>

      <div className='text-gray-400 text-center mb-4'>This just a static frontend clone of <a href="https://estatedev.in/" target='_blank' className='text-blue-800'>Estate</a></div>
    </div>
  )
}

export default Footer