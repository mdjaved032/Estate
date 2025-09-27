import {useEffect, useState} from 'react'
import { left_arrow, projectsData, right_arrow } from '../assets/assets'

const Project = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(4); // Large screens
      } else if (window.innerWidth >= 768) {
        setCardsToShow(2); // Medium screens
      } else {
        setCardsToShow(1); // Small screens
      }
    }

    updateCardsToShow();
    window.addEventListener('resize', updateCardsToShow);
    return () => window.removeEventListener('resize', updateCardsToShow);
  }, []);

  const prevProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0) ? projectsData.length - 1 : prevIndex - 1);
  }
  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
  }

  return (
    <div id='Projects' className='container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 w-full overflow-hidden'>
      <div className='items-center text-center'>
        <h1 className='text-2xl sm:text-4xl font-bold'>Projects <span className='underline underline-offset-4 font-light decoration-1'>Completed</span></h1>
        <p className='text-center text-gray-500 max-w-80 mb-10 mx-auto'>Crafting Spaces, Building Legacies—Explore Our Portfolio</p>
      </div>

      {/* slider button*/}
      <div className='flex justify-end items-center mb-8'>
        <button onClick={prevProject} className='p-3 bg-gray-200 rounded mr-2' aria-label='Previous Project'>
          <img src={left_arrow} alt="Previous" />
        </button>
        <button onClick={nextProject} className='p-3 bg-gray-200 rounded mr-2' aria-label='Next Project'>
          <img src={right_arrow} alt="Next" />
        </button>
      </div>

      {/* project slider container*/}
      <div className='overflow-hidden'>
        <div className='flex gap-8 transition-transform duration-500 ease-in-out' 
          style={{ transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)` }} 
        >
          {projectsData.map((project, index) => (
            <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
              <img src={project.image} alt={project.title} className='w-full h-auto mb-14'/>

              <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                  <h2 className='text-xl font-semibold text-gray-800'>{project.title}</h2>
                  <p>{project.price} <span className='p-1'>|</span> {project.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Project;