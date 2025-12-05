import { useEffect, useState } from 'react';
import './MagicCursor.css';

const MagicCursor = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [trails, setTrails] = useState([]);

  useEffect(() => {
    let trailId = 0;

    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });

      const newTrail = {
        id: trailId++,
        x: e.clientX,
        y: e.clientY,
        timestamp: Date.now()
      };

      setTrails(prev => [...prev.slice(-20), newTrail]);
    };

    window.addEventListener('mousemove', handleMouseMove);

    const interval = setInterval(() => {
      setTrails(prev => prev.filter(trail => Date.now() - trail.timestamp < 1000));
    }, 50);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <div
        className="magic-cursor"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`
        }}
      />
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="cursor-trail"
          style={{
            left: `${trail.x}px`,
            top: `${trail.y}px`,
            opacity: (index / trails.length) * 0.5,
            transform: `scale(${index / trails.length})`
          }}
        />
      ))}
    </>
  );
};

export default MagicCursor;
