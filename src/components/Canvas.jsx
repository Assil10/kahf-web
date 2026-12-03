import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const Canvas = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      draw(window.currentFrameData || { scene: 1, index: 0 });
    };
    
    window.addEventListener('resize', resize);
    resize();

    const render = () => {
      draw(window.currentFrameData || { scene: 1, index: 0 });
    };
    gsap.ticker.add(render);

    return () => {
      window.removeEventListener('resize', resize);
      gsap.ticker.remove(render);
    };
  }, []);

  const draw = ({ scene, index }) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const frames = scene === 1 ? window.scene1Frames : window.scene2Frames;
    if (!frames || frames.length === 0) return;
    
    const safeIndex = Math.min(Math.max(index, 0), frames.length - 1);
    const img = frames[safeIndex];
    
    if (!img || !img.complete || img.naturalWidth === 0) return;

    if (window.lastDrawnImage === img && window.lastCanvasWidth === canvas.width && window.lastCanvasHeight === canvas.height) {
        return;
    }
    
    window.lastDrawnImage = img;
    window.lastCanvasWidth = canvas.width;
    window.lastCanvasHeight = canvas.height;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const imgRatio = img.width / img.height;
    const canvasRatio = canvas.width / canvas.height;
    
    let drawWidth, drawHeight, offsetX, offsetY;
    if (imgRatio > canvasRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      drawHeight = canvas.height;
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  return <canvas ref={canvasRef} className="block w-full h-full bg-black"></canvas>;
};

export default Canvas;
