import React from 'react'
import { brand_img } from '../assets/assets';

const About = () => {
  return (
    <div id='About' className='flex flex-col items-center justify-center my-20 container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden'>
      <div className='items-center text-center'>
        <h1 className='text-2xl sm:text-4xl font-bold'>About <span className='underline underline-offset-4 font-light decoration-1'>Our Brand</span></h1>
        <p className='text-gray-500 max-w-80 mb-10'>Passionate About Properties, Dedicated to Your Vision</p>
      </div>

      <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
        <img src={brand_img} alt="Brand Image" className='w-full sm:w-1/2 max-w-lg'/>
        <div className='flex flex-col items-center md:items-start mt-10 text-gray-600'>

          <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
            <div>
              <p className='text-4xl font-semibold text-gray-800'>10+</p>
              <p className='text-gray-500'>Properties Sold</p>
            </div>
            <div>
              <p className='text-4xl font-semibold text-gray-800'>12+</p>
              <p className='text-gray-500'>Projects Completed</p>
            </div>
            <div>
              <p className='text-4xl font-semibold text-gray-800'>20+</p>
              <p className='text-gray-500'>Mn. Sq. Ft. Delivered</p>
            </div>
            <div>
              <p className='text-4xl font-semibold text-gray-800'>25+</p>
              <p className='text-gray-500'>Ongoing Projects</p>
            </div>
          </div>
          <p className='text-gray-600 my-10 max-w-md'>
            We are committed to delivering exceptional real estate solutions that exceed expectations. Our team of experienced professionals works tirelessly to ensure every project is executed with precision and care, turning your vision into reality.
          </p>
          <button className='bg-blue-500 text-white rounded px-6 py-2'>Learn More</button>
        </div>
      </div>
    </div>
  )
}

export default About;