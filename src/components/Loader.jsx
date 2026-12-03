import React, { useEffect, useState } from 'react';

const SCENE1_COUNT = 200;
const SCENE2_COUNT = 200;

const Loader = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const totalFrames = SCENE1_COUNT + SCENE2_COUNT;

    const loadImages = async () => {
      const loadImg = (src) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.onload = () => {
            loadedCount++;
            setProgress(Math.floor((loadedCount / totalFrames) * 100));
            resolve(img);
          };
          img.onerror = () => {
            loadedCount++;
            setProgress(Math.floor((loadedCount / totalFrames) * 100));
            resolve(img);
          };
          img.src = src;
        });
      };

      const scene1Promises = [];
      for (let i = 1; i <= SCENE1_COUNT; i++) {
        const num = i.toString().padStart(3, '0');
        scene1Promises.push(loadImg(`/scenes/scene1/ezgif-frame-${num}.jpg`));
      }

      const scene2Promises = [];
      for (let i = 1; i <= SCENE2_COUNT; i++) {
        const num = i.toString().padStart(3, '0');
        scene2Promises.push(loadImg(`/scenes/scene2/ezgif-frame-${num}.jpg`));
      }

      const s1 = await Promise.all(scene1Promises);
      const s2 = await Promise.all(scene2Promises);
      
      window.scene1Frames = s1;
      window.scene2Frames = s2;

      setFadeOut(true);
      setTimeout(() => {
        onLoaded();
      }, 500);
    };

    loadImages();
  }, [onLoaded]);

  return (
    <div className={`fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="text-white tracking-[0.3em] font-light text-3xl mb-4">
        Kahf كهف
      </div>
      <div className="text-white font-light text-sm tracking-widest">
        {progress}%
      </div>
    </div>
  );
};

export default Loader;
