import { useEffect, useRef } from 'react';
import './MorphingBackground.css';

const MorphingBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let time = 0;
    let animationId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const createGradient = (time) => {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);

      const hue1 = (time * 20) % 360;
      const hue2 = (time * 20 + 60) % 360;
      const hue3 = (time * 20 + 120) % 360;

      gradient.addColorStop(0, `hsl(${hue1}, 70%, 50%)`);
      gradient.addColorStop(0.5, `hsl(${hue2}, 70%, 45%)`);
      gradient.addColorStop(1, `hsl(${hue3}, 70%, 40%)`);

      return gradient;
    };

    const drawBlob = (x, y, radius, time) => {
      ctx.beginPath();
      for (let i = 0; i <= 360; i += 10) {
        const angle = (i * Math.PI) / 180;
        const wave = Math.sin(angle * 3 + time) * 20;
        const r = radius + wave;
        const px = x + Math.cos(angle) * r;
        const py = y + Math.sin(angle) * r;

        if (i === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.closePath();
    };

    const animate = () => {
      time += 0.01;

      const gradient = createGradient(time);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = 'overlay';

      const blob1X = canvas.width * 0.3 + Math.sin(time) * 100;
      const blob1Y = canvas.height * 0.3 + Math.cos(time * 0.8) * 100;
      drawBlob(blob1X, blob1Y, 200, time);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fill();

      const blob2X = canvas.width * 0.7 + Math.cos(time * 1.2) * 120;
      const blob2Y = canvas.height * 0.6 + Math.sin(time * 0.9) * 80;
      drawBlob(blob2X, blob2Y, 250, time * 1.5);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fill();

      const blob3X = canvas.width * 0.5 + Math.sin(time * 0.7) * 90;
      const blob3Y = canvas.height * 0.8 + Math.cos(time * 1.1) * 70;
      drawBlob(blob3X, blob3Y, 180, time * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.fill();

      ctx.globalCompositeOperation = 'source-over';

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} className="morphing-background" />;
};

export default MorphingBackground;
