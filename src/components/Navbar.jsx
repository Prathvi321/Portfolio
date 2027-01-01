import React, { useState } from 'react';

const Navbar = ({ navigateTo, activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', name: 'Home' },
    { id: 'technical-prowess', name: 'Technical Prowess' },
    { id: 'leetcode', name: 'LeetCode' },
    { id: 'creative-corner', name: 'Creative Corner' },
    { id: 'leadership-communication', name: 'Impact' },
    { id: 'contact', name: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/60 backdrop-blur-xl z-50 shadow-[0_8px_32px_rgba(0,0,0,0.6)] border-b border-white/10">
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-8 lg:px-12 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
          </svg>
          <span className="text-2xl font-extrabold text-white tracking-wider">Prathvi</span>
        </div>

        <div className="hidden md:flex space-x-8">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`text-slate-300 hover:text-white transition-colors duration-300 font-medium relative group
                ${activeSection === item.id ? 'text-blue-400 font-semibold' : ''}`}
            >
              {item.name}
              <span
                className={`absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-400 transform -translate-x-1/2 group-hover:w-full transition-all duration-300
                ${activeSection === item.id ? 'w-full' : ''}`}></span>
            </button>
          ))}
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}
            className="text-slate-200 focus:outline-none focus:text-blue-400">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"></path>
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"></path>
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-xl pb-4 border-t border-white/10">
          <div className="flex flex-col items-center space-y-3 px-6 pt-2">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => { navigateTo(item.id); setIsOpen(false); }}
                className={`block w-full text-center py-3 text-slate-300 hover:bg-white/10 hover:text-white transition-colors duration-300 rounded-md
                  ${activeSection === item.id ? 'bg-white/10 text-blue-400 font-semibold' : ''}`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;