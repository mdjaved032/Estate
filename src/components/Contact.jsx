import React from 'react'

const Contact = () => {
  return (
    <div className='p-6 py-20 lg:px-32 w-full overflow-hidden' id='Contact'>
      <div className='flex flex-col justify-center items-center text-center'>
        <h1 className='text-2xl sm:text-4xl font-bold'>Contact <span className='underline underline-offset-4 font-light decoration-1'>With Us</span></h1>
        <p className='text-gray-500 max-w-80 mb-12 mx-auto'>Ready to make a move? Let's build your future together</p>
      </div>

      {/* Contact form */}
      <form action="" className='max-w-2xl mx-auto  text-gray-500 pt-8 flex flex-col'>
        <div className='w-full'>
          <label htmlFor="Name">Your Name</label>
          <input className='px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-300 w-full' 
            type="text" id='Name' placeholder='Your Name'/>
        </div>

        <div className='w-full mt-4'>
          <label htmlFor="Name">Your Email</label>
          <input className='px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-300 w-full'
            type="email" id='Email' placeholder='Your Email'/>
        </div>

        <div className='w-full mt-4'>
          <label htmlFor="Message">Message</label>
          <textarea className='px-3 py-2 h-48 resize-none rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-300 w-full'
            type="text" id='Message' placeholder='Message'/>
        </div>

        <button onClick={(e) => {e.preventDefault}} type='submit' className='w-fit ml-auto bg-blue-400 border border-white px-4 md:px-8 py-2 rounded text-white text-center'>
          Submit
        </button>
      </form>
    </div>
  )
}

export default Contact