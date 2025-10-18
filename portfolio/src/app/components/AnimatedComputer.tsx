"use client";
import React, { useEffect, useRef } from 'react';
import lottie from 'lottie-web';

interface AnimatedComputerProps {
  darkMode: boolean;
}

const AnimatedComputer: React.FC<AnimatedComputerProps> = ({ darkMode }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      console.log('AnimatedComputer: Initializing Lottie animation');
      const animation = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: '/Programming Computer.json',
      });

      animation.addEventListener('DOMLoaded', () => {
        console.log('AnimatedComputer: Lottie animation loaded successfully');
      });

      animation.addEventListener('error', (error) => {
        console.error('AnimatedComputer: Lottie animation error:', error);
      });

      return () => {
        console.log('AnimatedComputer: Cleaning up Lottie animation');
        animation.destroy();
      };
    }
  }, []);

  return (
    <div className="relative w-full max-w-md h-96 mx-auto">
      {/* Lottie Animation Container */}
      <div
        ref={containerRef}
        className="w-full h-full transform hover:scale-105 transition-transform duration-700"
      >
        {/* Fallback Image */}
        <img
          src="https://placehold.co/300x200?text=Fallback+Laptop"
          alt="Fallback Laptop"
          className="w-full h-full object-contain absolute top-0 left-0"
          style={{ display: containerRef.current?.childElementCount ? 'none' : 'block' }}
        />
      </div>
      {/* Optional Overlay for Dark Mode */}
      <div
        className={`absolute inset-0 pointer-events-none ${
          darkMode ? 'bg-black/10' : 'bg-white/10'
        } rounded-3xl`}
      />
    </div>
  );
};

export default AnimatedComputer;
