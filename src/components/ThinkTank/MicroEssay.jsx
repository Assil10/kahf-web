import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const MicroEssay = ({ chapter, title, bodyParagraphs, alignment = 'left' }) => {
  const containerRef = useRef(null);
  const parallaxRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!containerRef.current) return;

    // Fade in text blocks
    const elements = containerRef.current.querySelectorAll('.essay-stagger');
    gsap.fromTo(elements, 
      { x: alignment === 'left' ? -30 : 30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          scroller: '#main-scroll-wrapper',
          start: 'top bottom-=150px',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Parallax background decorative element
    if (parallaxRef.current) {
        gsap.to(parallaxRef.current, {
            y: -80,
            ease: 'none',
            scrollTrigger: {
                trigger: containerRef.current,
                scroller: '#main-scroll-wrapper',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    }

  }, [alignment]);

  return (
    <div ref={containerRef} className={`relative w-full max-w-4xl mx-auto my-32 flex flex-col ${alignment === 'right' ? 'items-end text-right' : 'items-start text-left'}`}>
      
      {/* Subtle Abstract Parallax Decor */}
      <div 
        ref={parallaxRef}
        className={`absolute -z-10 text-[180px] font-serif leading-none text-[#d6c9a3] opacity-30 select-none pointer-events-none ${alignment === 'right' ? '-right-10' : '-left-10'} -top-20`}
      >
        {chapter}
      </div>

      <div className="essay-stagger mb-2">
        <span className="text-xs uppercase tracking-[0.3em] text-[#8a7f61] font-sans font-medium">{`Chapter ${chapter}`}</span>
      </div>
      
      <h2 className="essay-stagger text-4xl md:text-5xl font-['Cormorant_Garamond'] text-[#2d291e] mb-8 max-w-2xl leading-tight">
        {title}
      </h2>

      <div className={`space-y-6 text-[#5b5444] font-sans font-light leading-relaxed max-w-xl text-[15px] md:text-base ${alignment === 'right' ? 'mr-0 ml-auto' : ''}`}>
        {bodyParagraphs.map((para, idx) => (
          <p key={idx} className="essay-stagger">
            {para}
          </p>
        ))}
      </div>
      
    </div>
  );
};

export default MicroEssay;
