'use client';

import { useEffect, useRef } from 'react';

import { startParticles } from './particles';

export default function ParticleNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) return startParticles(canvasRef.current);
  }, []);

  return (
    <canvas
      id="particles"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
