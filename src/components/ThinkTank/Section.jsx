import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InsightCard from './InsightCard';
import MicroEssay from './MicroEssay';

const ThinkTankSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const header = document.querySelector('.global-header-wrapper');
    if (!sectionRef.current || !header) return;

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      scroller: '#main-scroll-wrapper',
      start: 'top 150px',
      onEnter: () => gsap.to(header, { opacity: 0, y: -50, duration: 0.5, ease: 'power2.out' }),
      onLeaveBack: () => gsap.to(header, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' })
    });

    return () => st.kill();
  }, []);
  return (
    // 'bg-[#E0D3AF]' acts as the heavy architectural backdrop for the think-tank section.
    // 'relative z-50' ensures it structurally covers the absolutely-positioned cave elements as it scrolls up into view.
    <section ref={sectionRef} className="relative z-[50] w-full min-h-screen bg-[#E0D3AF] pt-24 pb-32 px-6 md:px-12 lg:px-24 overflow-hidden">
      
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="w-full flex flex-col items-center justify-center py-24 mb-12 text-center">
          <h1 className="font-['Cormorant_Garamond'] text-5xl md:text-7xl text-[#2a261c] mb-6 drop-shadow-sm">
            Ethereal Insights
          </h1>
          <p className="font-sans font-light tracking-wide text-[#6e6756] max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Delve into focused contemplations mapping the psychological frameworks of aesthetics, the ethical pathways of tech topology, and the profound depth inherently found in intentional silence.
          </p>
        </div>

        {/* Insight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          <InsightCard 
            delay={0}
            category="Philosophy"
            title="The Topology of Silence"
            description="When narrative space is emptied, meaning naturally flows into the void to complete the geometry."
          />
          <InsightCard 
            delay={0.15}
            category="Ethics"
            title="Synthetic Morality"
            description="If we assign values sequentially to artificial minds, do they inherit our flaws or invent new virtues?"
          />
          <InsightCard 
            delay={0.3}
            category="Aesthetics"
            title="Brutalism as Comfort"
            description="How harsh, structurally unyielding visual lines provide an unexpected psychological anchoring in chaotic times."
          />
        </div>

        {/* Deep Dive Micro-Essays */}
        <MicroEssay 
          chapter="01"
          alignment="left"
          title="Navigating the Subterranean Mindscape"
          bodyParagraphs={[
            "We frequently confuse visibility with clarity. In deeply lit corridors—metaphorically and physically—our optics are so saturated with information that we lose the thread of raw architecture. True structure is felt most accurately in the subtle shadows.",
            "This space serves as a holding container for those quiet, profound structural realizations. An intellectual sanctuary stripped of ornamental interference where the raw weight of a philosophy can be properly measured."
          ]}
        />

        <MicroEssay 
          chapter="02"
          alignment="right"
          title="Digital Ethics in the Anteroom"
          bodyParagraphs={[
            "As our systems rapidly escalate in their autonomous capability, we are forced to codify previously abstract moral stances onto a hard grid. We are no longer debating theory at a podium; we are hard-baking ethics into the permanent infrastructure of the coming epochs.",
            "If an algorithmic agent is tasked with parsing a human dilemma, what weight class do we assign to subjective human mercy?"
          ]}
        />
        
        {/* Newsletter CTA */}
        <div className="w-full mt-32 max-w-3xl mx-auto bg-[#F4EFE6] rounded-3xl p-12 text-center border border-[#d6c79c] shadow-[0_20px_50px_-15px_rgba(150,135,100,0.15)] transition-all duration-700 hover:shadow-[0_20px_50px_-10px_rgba(150,135,100,0.25)]">
            <h3 className="font-['Cormorant_Garamond'] text-3xl text-[#2a261c] mb-3">Join the Foyer</h3>
            <p className="font-sans font-light text-[#6e6756] text-sm mb-8 max-w-sm mx-auto">
                Exclusive frameworks and deeper philosophical inquiries delivered directly. No algorithmic interference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="flex-1 bg-transparent border-b border-[#a89569] px-4 py-3 text-[#2a261c] font-sans font-light text-sm focus:outline-none focus:border-[#2a261c] transition-colors placeholder:text-[#a89569]/60"
                />
                <button className="bg-[#2a261c] text-[#F4EFE6] font-sans font-medium text-xs tracking-widest uppercase px-8 py-4 rounded-none hover:bg-[#1a1711] transition-colors duration-300">
                    Enter
                </button>
            </div>
        </div>

      </div>
    </section>
  );
};

export default ThinkTankSection;
