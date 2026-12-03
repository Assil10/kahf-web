import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const IntroPhrases = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggerElem = document.querySelector('.scroll-container');
    if (!triggerElem || !leftRef.current || !rightRef.current) return;

    const endPosition = () => 'top+=' + (triggerElem.offsetHeight * 0.2) + ' top';

    const st = ScrollTrigger.create({
      trigger: triggerElem,
      scroller: '#main-scroll-wrapper',
      start: 'top top',
      end: endPosition,
      scrub: true,
      animation: gsap.to([leftRef.current, rightRef.current], {
        opacity: 0,
        filter: 'blur(15px)',
        scale: 1.1,
        y: -40,
        ease: 'power1.inOut',
      })
    });

    return () => {
      st.kill();
    };
  }, []);

  const sharedTextClass = "font-['Cormorant_Garamond'] text-3xl md:text-5xl font-light italic tracking-[0.1em] drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] opacity-90 will-change-[transform,opacity,filter]";

  return (
    <div className="fixed top-0 left-0 w-full h-[100vh] pointer-events-none z-[5] text-white">
      <div 
        ref={leftRef}
        className={`absolute left-[8vw] top-[30vh] md:top-[40vh] w-[80vw] md:w-auto text-left md:text-left ${sharedTextClass}`}
      >
        Clarity in shadow
      </div>
      
      <div 
        ref={rightRef}
        className={`absolute right-[8vw] top-[60vh] md:top-[40vh] w-[80vw] md:w-auto text-right ${sharedTextClass}`}
      >
        Deeper than seen
      </div>
    </div>
  );
};

export default IntroPhrases;
