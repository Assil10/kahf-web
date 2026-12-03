import React, { useRef, useEffect } from 'react';
import Loader from './components/Loader';
import Canvas from './components/Canvas';
import Header from './components/Header';
import SceneText from './components/SceneText';
import IntroPhrases from './components/IntroPhrases';
import ThinkTankSection from './components/ThinkTank/Section';
import { useFrameScroll } from './hooks/useFrameScroll';

const SceneManager = () => {
  const containerRef = useRef(null);
  useFrameScroll(containerRef);

  return (
    <div id="main-scroll-wrapper" className="w-full h-screen overflow-y-auto overflow-x-hidden">
      <div ref={containerRef} className="relative w-full h-[600vh] bg-black scroll-container">
        <IntroPhrases />
        <div className="fixed bottom-8 w-full flex flex-col items-center justify-center gap-3 z-[100] pointer-events-none opacity-indicator transition-opacity duration-1000 opacity-60">
          {/* Desktop Mouse Icon - hidden on mobile */}
          <img 
            src="/scenes/mouse.png" 
            alt="Scroll down" 
            className="hidden md:block w-[24px] h-auto animate-bounce invert opacity-80" 
          />
          
          {/* Mobile Hand Icon - hidden on desktop */}
          <img 
            src="/scenes/hand.png" 
            alt="Scroll down" 
            className="block md:hidden w-[24px] h-auto animate-bounce invert opacity-80" 
          />
          
          <div className="text-[9px] tracking-[0.8em] ml-[0.4em] font-sans font-light text-[#d0d0d0] uppercase">
            Scroll
          </div>
        </div>
        <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-0">
          <Canvas />
        </div>
        <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-10 font-['Cormorant_Garamond']">
          <SceneText />
        </div>
      </div>

      <ThinkTankSection />

    </div>
  );
};

function App() {
  const [loaded, setLoaded] = React.useState(false);

  return (
    <>
      <Header loaded={loaded} />
      {!loaded && <Loader onLoaded={() => setLoaded(true)} />}
      {loaded && <SceneManager />}
    </>
  );
}

export default App;
