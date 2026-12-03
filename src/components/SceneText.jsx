import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const AnimatedText = ({ text, containerRef }) => {
  const words = text.split(' ');
  const subtitleClass = "text-[#f8f8f8] text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[0.15em] font-['Cormorant_Garamond'] font-light italic drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]";

  return (
    <div ref={containerRef} className="absolute inset-0 flex flex-col justify-end items-center pb-[20vh] text-center pointer-events-none">
      <div className={`flex flex-wrap justify-center gap-[0.5em] overflow-hidden ${subtitleClass}`}>
        {words.map((word, index) => (
          <span key={index} className="overflow-hidden pb-2">
            <span className="word-inner inline-block translate-y-[120%] opacity-0 origin-bottom-left">
              {word}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};

const SceneText = () => {
  const container1Ref = useRef(null);
  const container2Ref = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggerElem = document.querySelector('.scroll-container');
    if (!triggerElem) return;

    const animProps = {
      from: { y: '120%', opacity: 0, rotateZ: 3 },
      to: { 
        y: '0%', 
        opacity: 1, 
        rotateZ: 0, 
        stagger: 0.15, 
        yoyo: true, 
        repeat: 1, 
        ease: 'power3.out',
        duration: 2
      }
    };

    const st1 = ScrollTrigger.create({
      trigger: triggerElem,
      scroller: '#main-scroll-wrapper',
      start: () => 'top+=' + (triggerElem.offsetHeight * 0.2) + ' top',
      end: () => 'top+=' + (triggerElem.offsetHeight * 0.45) + ' top',
      scrub: 1.5,
      animation: gsap.fromTo(container1Ref.current.querySelectorAll('.word-inner'), animProps.from, animProps.to)
    });

    const st2 = ScrollTrigger.create({
      trigger: triggerElem,
      scroller: '#main-scroll-wrapper',
      start: () => 'top+=' + (triggerElem.offsetHeight * 0.7) + ' top',
      end: () => 'top+=' + (triggerElem.offsetHeight * 0.95) + ' top',
      scrub: 1.5,
      animation: gsap.fromTo(container2Ref.current.querySelectorAll('.word-inner'), animProps.from, animProps.to)
    });

    return () => {
      st1.kill();
      st2.kill();
    };
  }, []);

  return (
    <>
      <AnimatedText text="What I've left behind" containerRef={container1Ref} />
      <AnimatedText text="Further than most go" containerRef={container2Ref} />
    </>
  );
};

export default SceneText;
