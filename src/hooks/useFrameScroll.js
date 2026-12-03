import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const SCENE1_COUNT = 200;
const SCENE2_COUNT = 200;

export const useFrameScroll = (containerRef) => {
  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.registerPlugin(ScrollTrigger);

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      scroller: '#main-scroll-wrapper',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        
        if (progress > 0.01) {
            const ind = document.querySelector('.opacity-indicator');
            if (ind) {
               ind.style.opacity = '0';
            }
        } else {
            const ind = document.querySelector('.opacity-indicator');
            if (ind) {
               ind.style.opacity = '';
            }
        }
        
        let scene, index;
        if (progress < 0.5) {
          const localProgress = Math.min(progress * 2, 1);
          scene = 1;
          index = Math.floor(localProgress * (SCENE1_COUNT - 1));
        } else {
          const localProgress = Math.min((progress - 0.5) * 2, 1);
          scene = 2;
          index = Math.floor(localProgress * (SCENE2_COUNT - 1));
        }

        window.currentFrameData = { scene, index };
      }
    });

    return () => st.kill();
  }, [containerRef]);
};
