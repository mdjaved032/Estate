import Navbar from './Navbar.jsx'

const Header = () => {
  return (
    <div className='min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden' style={{ backgroundImage: "url('/header_img.png')" }} id='Header'>
      <Navbar />
      <div className='container text-center mx-auto px-8 md:px-20 lg:px-32 text-white flex flex-col gap-6 justify-center items-center'>
        <h2 className='text-4xl md:text-7xl inline-block max-w-3xl font-semibold font-outfit'>Explore homes that fits your dream</h2>
        <div className='grid grid-cols-2 gap-2 sm:gap-4'>
          <a href="#Project" className='border border-white px-4 md:px-8 py-2 rounded text-center'>Project</a>
          <a href="#Contact" className='bg-blue-400 border border-white px-4 md:px-8 py-2 rounded text-center'>Contact Us</a>
        </div>
      </div>
    </div>
  )
}

export default Header;