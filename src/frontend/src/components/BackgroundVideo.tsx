import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface BackgroundVideoProps {
  isSection3Active: boolean;
  isWarmOverlay: boolean;
}

export default function BackgroundVideo({ isSection3Active, isWarmOverlay }: BackgroundVideoProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div className="fixed inset-0 w-full h-full z-0">
      {/* Warmer romantic gradient background with cinematic zoom */}
      <div 
        className={`absolute inset-0 bg-gradient-to-br from-rose-950 via-rose-900/80 to-amber-950/90 ${
          prefersReducedMotion 
            ? '' 
            : isSection3Active 
              ? 'transition-transform duration-[8000ms] ease-out scale-110' 
              : 'transition-transform duration-[8000ms] ease-out scale-100'
        }`}
      />

      {/* Subtle vignette for cinematic feel */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/40" />

      {/* Film grain texture overlay (subtle) */}
      <div 
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }}
      />

      {/* Readable overlay - darker for normal, warmer for final state */}
      <div 
        className={`absolute inset-0 transition-all duration-1000 ${
          isWarmOverlay 
            ? 'bg-gradient-to-br from-rose-950/80 via-amber-950/75 to-orange-900/80' 
            : 'bg-gradient-to-b from-black/65 via-black/55 to-black/70'
        }`}
      />

      {/* Soft light leak effect for warmth */}
      <div 
        className={`absolute inset-0 bg-gradient-to-tr from-transparent via-rose-500/5 to-amber-500/10 transition-opacity duration-1000 ${
          isWarmOverlay ? 'opacity-100' : 'opacity-40'
        }`}
      />
    </div>
  );
}
