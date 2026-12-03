import React, { useState, useEffect } from 'react';

const Header = ({ loaded }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (loaded) {
      const timer = setTimeout(() => setMounted(true), 100);
      return () => clearTimeout(timer);
    }
  }, [loaded]);

  const glassStyle = {
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '999px',
    boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.07), 0 4px 30px rgba(0,0,0,0.3)',
  };

  const linkClass = "text-white font-[200] text-[15px] sm:text-[16px] tracking-[0.08em] hover:opacity-50 transition-opacity duration-300 decoration-none cursor-pointer";

  // If not loaded, don't show to avoid jumping, or just keep opacity-0
  const animClass = mounted
    ? 'opacity-100 translate-y-0'
    : 'opacity-0 -translate-y-[10px]';

  return (
    <div className={`global-header-wrapper fixed top-[20px] left-0 w-full z-[1000] flex flex-col items-center justify-center transition-all duration-[600ms] ease-out font-['Cormorant_Garamond'] ${animClass}`}>

      {/* Mobile Layout */}
      <div className="md:hidden flex flex-col items-center gap-6 w-[90%] max-w-[450px]">
        <img src="/scenes/logo.png" alt="Logo" className="h-[120px] w-auto" />
        <div className="flex items-center justify-between w-full px-[32px] py-[16px]" style={glassStyle}>
          <div className="flex flex-col gap-[6px] cursor-pointer hover:opacity-50 transition-opacity p-2 -ml-2">
            <span className="w-6 h-[1.5px] bg-white"></span>
            <span className="w-6 h-[1.5px] bg-white"></span>
            <span className="w-6 h-[1.5px] bg-white"></span>
          </div>
          <button className="text-white font-[200] text-[15px] tracking-[0.08em] px-6 py-2 rounded-full transition-colors duration-300 hover:bg-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.2)]">
            Let's Talk
          </button>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex items-center justify-center w-[90%] max-w-[1000px] gap-[24px]">

        {/* Left Panel */}
        <div style={glassStyle} className="flex items-center justify-center px-[36px] py-[14px] gap-10">
          <a className={linkClass}>Home</a>
          <a className={linkClass}>Work</a>
          <a className={linkClass}>About</a>
        </div>

        {/* Logo */}
        <div className="flex-shrink-0 flex items-center justify-center">
          <img src="/scenes/logo.png" alt="Logo" className="h-[120px] w-auto" />
        </div>

        {/* Right Panel */}
        <div style={glassStyle} className="flex items-center justify-center px-[36px] py-[14px] gap-10">
          <a className={linkClass}>Skills</a>
          <a className={linkClass}>Contact</a>
          <button className="text-white font-[200] text-[15px] tracking-[0.08em] px-6 py-2 rounded-full transition-colors duration-300 hover:bg-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.2)]">
            Let's Talk
          </button>
        </div>
      </div>

    </div>
  );
};

export default Header;
