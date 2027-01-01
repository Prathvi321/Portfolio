import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black/60 backdrop-blur-md py-8 text-center text-slate-400 text-base border-t border-white/10">
      <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-8 lg:px-12">
        <p>&copy; {new Date().getFullYear()} Prathvi Singh Thakur. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;