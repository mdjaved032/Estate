import { useState } from 'react'
import { logo, menu_icon } from '../assets/assets.js'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menu = [
    { name: "Home", link: "#Header" },
    { name: "About", link: "#About" },
    { name: "Projects", link: "#Projects" },
    { name: "Testimonials", link: "#Testimonials" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className='absolute top-0 left-0 w-full z-10'>
      <div className='container mx-auto flex justify-between items-center py-4 px-6 bg-transparent'>
        <img src={logo} alt="Logo" />
        <ul className='hidden md:flex gap-7 text-white'>
          {menu.map((item, index) => (
            <li key={index} className='cursor-pointer hover:text-orange-400'>
              <a href={item.link}>{item.name}</a>
            </li>
          ))}
        </ul>
        <button className='hidden md:block bg-white px-8 py-2 rounded-full'>Sign Up</button>

        <img src={menu_icon} alt="menu icon" className='md:hidden w-7' onClick={toggleMenu} />
        {isMenuOpen && (
          <div className='absolute top-16 right-6 bg-white rounded shadow-lg p-4 w-40 flex flex-col gap-4 md:hidden'>
            <ul className='flex flex-col gap-4 text-gray-800'>
              {menu.map((item, index) => (
                <li key={index} className='cursor-pointer hover:text-orange-400'>
                  <a onClick={toggleMenu} href={item.link}>{item.name}</a>
                </li>
              ))}
            </ul>
            <button className='bg-blue-400 text-white px-8 py-2 rounded-full mt-2' onClick={toggleMenu}>Sign Up</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar;