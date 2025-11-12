import React from 'react'

 const Navbar = () => {
  return (
    <div> 
      <header className="fixed top-0 left-0 w-full bg-blue-900 shadow-md hover:bg-blue-900/30 backdrop-blur-md z-50">
    <nav className="max-w-[1000px] mx-auto flex justify-between items-center py-4 px-4">
      
  
      <div className="text-white font-bold text-2xl tracking-tight">DENTACARE</div>
      
      
      <div className="flex items-center space-x-6">
        <ul className="flex space-x-4">
          <li><a href="#" className="text-white hover:text-blue-200 transition-transform transform hover:scale-110">Home</a></li>
          <li><a href="#" className="text-white hover:text-blue-200 transition-transform transform hover:scale-110">About</a></li>
          <li><a href="#" className="text-white hover:text-blue-200 transition-transform transform hover:scale-110">Services</a></li>
          <li><a href="#" className="text-white hover:text-blue-200 transition-transform transform hover:scale-110">Doctors</a></li>
          <li><a href="#" className="text-white hover:text-blue-200 transition-transform transform hover:scale-110">Blog</a></li>
          <li><a href="#" className="text-white hover:text-blue-200 transition-transform transform hover:scale-110">Contact</a></li>
        </ul>
        
        <button className="ml-4 bg-blue-500 text-white font-semibold px-4 py-2 rounded-full hover:bg-blue-500 shadow-blue-500/30">
          Book Appointment
        </button>
      </div>
    </nav>
  </header>
  </div>
  );
}

export default Navbar;
