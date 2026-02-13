import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Heart {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  rotation: number;
  size: number;
  wave: number;
}

export default function FullScreenHeartFinale() {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      // Reduced motion: show fewer, slower hearts
      const reducedHearts: Heart[] = [];
      for (let i = 0; i < 15; i++) {
        reducedHearts.push({
          id: i,
          x: (Math.random() - 0.5) * 60,
          y: (Math.random() - 0.5) * 60,
          delay: Math.random() * 2,
          duration: 4 + Math.random() * 2,
          rotation: Math.random() * 180,
          size: 0.8 + Math.random() * 0.4,
          wave: 0
        });
      }
      setHearts(reducedHearts);
      return;
    }

    // Full animation: multiple waves of hearts filling the screen
    const allHearts: Heart[] = [];
    const wavesCount = 4;
    const heartsPerWave = 30;

    for (let wave = 0; wave < wavesCount; wave++) {
      for (let i = 0; i < heartsPerWave; i++) {
        const heartId = wave * heartsPerWave + i;
        allHearts.push({
          id: heartId,
          x: (Math.random() - 0.5) * 120, // Wider spread
          y: (Math.random() - 0.5) * 120, // Taller spread
          delay: wave * 0.8 + Math.random() * 1.2,
          duration: 3 + Math.random() * 2,
          rotation: Math.random() * 720, // More rotation
          size: 0.6 + Math.random() * 0.8,
          wave: wave
        });
      }
    }
    setHearts(allHearts);
  }, [prefersReducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute left-1/2 top-1/2 animate-heart-finale"
          style={{
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            '--tx': `${heart.x}vw`,
            '--ty': `${heart.y}vh`,
            '--rotation': `${heart.rotation}deg`,
            '--scale': heart.size
          } as React.CSSProperties}
        >
          <img
            src="/assets/generated/heart-particle.dim_64x64.png"
            alt=""
            className="w-10 h-10 md:w-16 md:h-16 opacity-90"
            style={{
              filter: `hue-rotate(${heart.wave * 15}deg) brightness(1.2)`
            }}
          />
        </div>
      ))}

      <style>{`
        @keyframes heart-finale {
          0% {
            transform: translate(-50%, -50%) scale(0) rotate(0deg);
            opacity: 0;
          }
          5% {
            opacity: 0.9;
          }
          15% {
            transform: translate(-50%, -50%) scale(var(--scale)) rotate(0deg);
            opacity: 0.9;
          }
          100% {
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) 
                       scale(calc(var(--scale) * 0.4)) 
                       rotate(var(--rotation));
            opacity: 0;
          }
        }
        
        .animate-heart-finale {
          animation: heart-finale forwards ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          @keyframes heart-finale {
            0% {
              transform: translate(-50%, -50%) scale(0);
              opacity: 0;
            }
            20% {
              transform: translate(-50%, -50%) scale(var(--scale));
              opacity: 0.7;
            }
            100% {
              transform: translate(calc(-50% + var(--tx) * 0.5), calc(-50% + var(--ty) * 0.5)) 
                         scale(calc(var(--scale) * 0.6));
              opacity: 0;
            }
          }
        }
      `}</style>
    </div>
  );
}
