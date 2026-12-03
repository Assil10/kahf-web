import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const InsightCard = ({ title, category, description, delay = 0 }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    if (!cardRef.current) return;

    gsap.fromTo(cardRef.current, 
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: delay,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          scroller: '#main-scroll-wrapper', // Ensure it triggers inside our main scroll wrapper
          start: 'top bottom-=100px',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, [delay]);

  return (
    <div 
      ref={cardRef}
      className="group relative bg-[#F4EFE6] rounded-2xl p-8 transition-all duration-500 hover:scale-[1.02] border border-[#d6c79c] hover:shadow-[0_15px_40px_-10px_rgba(150,135,100,0.3)] cursor-pointer flex flex-col justify-between min-h-[250px]"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs uppercase tracking-widest text-[#a89569] font-sans font-medium">{category}</span>
          <svg className="w-5 h-5 text-[#c7b588] transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
        <h3 className="text-2xl font-['Cormorant_Garamond'] text-[#3a3528] mb-3 leading-snug">{title}</h3>
        <p className="text-[#6e6756] font-sans font-light leading-relaxed text-sm">
          {description}
        </p>
      </div>
      
      <div className="mt-8">
        <div className="h-[1px] w-full bg-[#e3d8bb] relative overflow-hidden">
           <div className="absolute top-0 left-0 h-full bg-[#a89569] w-0 group-hover:w-full transition-all duration-700 ease-out"></div>
        </div>
      </div>
    </div>
  );
};

export default InsightCard;
