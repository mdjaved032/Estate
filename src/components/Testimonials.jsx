import { star_icon, testimonialsData } from '../assets/assets'

const Testimonials = () => {
  return (
    <div className='container mx-auto py-20 md:px-20 lg:px-32 w-full overflow-hidden' id='Testimonials'>
      <div className='flex flex-col justify-center items-center text-center'>
        <h1 className='text-2xl sm:text-4xl font-bold'>Customer <span className='underline underline-offset-4 font-light decoration-1'>Testinomials</span></h1>
        <p className='text-gray-500 max-w-80 mb-12 mx-auto'>Real Stories from those who found home with us</p>
      </div>

      {/* tesimonials containers */}
      <div className='flex flex-wrap justify-center gap-8'>
        {testimonialsData.map((testimonial, index) => (
          <div key={index} className='max-w-[340px] border border-gray-300 shadow-xl rounded px-6 py-12 text-center'>
            <img className='size-20 rounded-full mx-auto mb-4' src={testimonial.image} alt={testimonial.alt} />
            <h2 className='text-xl text-gray-700 font-medium'>{testimonial.name}</h2>
            <p className='text-gray-500'>{testimonial.title}</p>
            <div className='flex justify-center mt-2 mb-4 gap-1'>
              {Array.from({length: testimonial.rating}, (item, index) => (
                <img key={index} src={star_icon} alt="" />
              ))}
            </div>
            <p className='text-gray-600'>{testimonial.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials