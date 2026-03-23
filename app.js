import React, { useState, useEffect } from 'react';

export default function App() {
  const [rotation, setRotation] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    const frame = setInterval(() => setRotation(r => r + 0.05), 30);
    const handleMove = (e) => setMouseY(e.clientY / window.innerHeight);
    window.addEventListener('mousemove', handleMove);
    return () => {
      clearInterval(frame);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center overflow-hidden">
      <div className="relative flex flex-col gap-3">
        {[...Array(20)].map((_, i) => {
          // Har bir nuqta uchun matematik hisob-kitob
          const angle = rotation + (i * 0.3);
          const x = Math.sin(angle) * (100 + mouseY * 50);
          const opacity = (Math.cos(angle) + 1) / 2; // Oldinda yorqin, orqada xira
          const scale = 0.5 + opacity;

          return (
            <div key={i} className="relative flex items-center justify-center h-4 w-64">
              {/* Chap tomondagi nuqta */}
              <div 
                className="absolute w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3