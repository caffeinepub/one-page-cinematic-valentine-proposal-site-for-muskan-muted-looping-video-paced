import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Heart {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  rotation: number;
}

export default function HeartBurst() {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const heartCount = prefersReducedMotion ? 10 : 20;
    const newHearts: Heart[] = [];
    
    for (let i = 0; i < heartCount; i++) {
      newHearts.push({
        id: i,
        x: Math.random() * 100 - 50,
        y: Math.random() * 100 - 50,
        delay: Math.random() * 0.5,
        duration: prefersReducedMotion ? 2.5 : (1.5 + Math.random() * 1),
        rotation: Math.random() * 360
      });
    }
    setHearts(newHearts);
  }, [prefersReducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-heart"
          style={{
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            '--tx': `${heart.x}vw`,
            '--ty': `${heart.y}vh`,
            '--rotation': `${heart.rotation}deg`
          } as React.CSSProperties}
        >
          <img
            src="/assets/generated/heart-particle.dim_64x64.png"
            alt=""
            className="w-8 h-8 md:w-12 md:h-12 opacity-80"
          />
        </div>
      ))}

      <style>{`
        @keyframes float-heart {
          0% {
            transform: translate(0, 0) rotate(0deg) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
            transform: translate(0, 0) rotate(0deg) scale(1);
          }
          100% {
            transform: translate(var(--tx), var(--ty)) rotate(var(--rotation)) scale(0.3);
            opacity: 0;
          }
        }
        
        .animate-float-heart {
          animation: float-heart forwards ease-out;
        }

        @media (prefers-reduced-motion: reduce) {
          @keyframes float-heart {
            0% {
              transform: translate(0, 0) scale(0);
              opacity: 0;
            }
            20% {
              opacity: 0.6;
              transform: translate(0, 0) scale(1);
            }
            100% {
              transform: translate(calc(var(--tx) * 0.5), calc(var(--ty) * 0.5)) scale(0.5);
              opacity: 0;
            }
          }
        }
      `}</style>
    </div>
  );
}
