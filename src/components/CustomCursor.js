// src/components/CustomCursor.js
import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e) => {
      // Check if hovering over interactive elements
      const isInteractive = e.target.tagName === 'BUTTON' || 
                           e.target.tagName === 'A' || 
                           e.target.tagName === 'INPUT' ||
                           e.target.style.cursor === 'pointer' ||
                           e.target.closest('button') ||
                           e.target.closest('a');
      setIsHovering(isInteractive);
    };

    const handleMouseLeave = () => setIsHovering(false);

    // Hide default cursor
    document.body.style.cursor = 'none';

    document.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.body.style.cursor = 'auto';
      document.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const cursorStyle = {
    position: 'fixed',
    left: mousePosition.x,
    top: mousePosition.y,
    width: isHovering ? '30px' : '20px',
    height: isHovering ? '30px' : '20px',
    background: isClicking 
      ? 'linear-gradient(45deg, #ff6b6b, #ee5a52)'
      : isHovering 
        ? 'linear-gradient(45deg, #4ecdc4, #44a08d)'
        : 'linear-gradient(45deg, #667eea, #764ba2)',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9999,
    transform: 'translate(-50%, -50%)',
    transition: 'all 0.1s ease',
    boxShadow: isHovering ? '0 0 20px rgba(78, 205, 196, 0.5)' : '0 0 10px rgba(102, 126, 234, 0.3)',
    border: '2px solid rgba(255, 255, 255, 0.8)',
    animation: isClicking ? 'pulse 0.2s ease' : 'float 3s ease-in-out infinite'
  };

  const trailStyle = {
    position: 'fixed',
    left: mousePosition.x,
    top: mousePosition.y,
    width: '8px',
    height: '8px',
    background: 'rgba(102, 126, 234, 0.3)',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9998,
    transform: 'translate(-50%, -50%)',
    animation: 'fade 0.5s ease-out forwards'
  };

  return (
    <>
      {/* Main cursor */}
      <div style={cursorStyle} />
      
      {/* Cursor trail */}
      <div style={trailStyle} />
      
      {/* CSS animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.1); }
        }
        
        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(0.8); }
          100% { transform: translate(-50%, -50%) scale(1); }
        }
        
        @keyframes fade {
          0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
        }
        
        /* Hide cursor on mobile devices */
        @media (max-width: 768px) {
          body {
            cursor: auto !important;
          }
          [data-custom-cursor] {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
