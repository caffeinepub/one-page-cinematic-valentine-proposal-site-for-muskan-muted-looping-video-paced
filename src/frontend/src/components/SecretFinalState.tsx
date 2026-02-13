import PacedReveal from './PacedReveal';
import { Heart } from 'lucide-react';
import ProposalButton from './ProposalButtons';
import ProposalSurface from './ProposalSurface';

interface SecretFinalStateProps {
  onEndingClick: () => void;
}

export default function SecretFinalState({ onEndingClick }: SecretFinalStateProps) {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-20">
      <ProposalSurface className="backdrop-blur-xl">
        <PacedReveal
          lines={[
            { text: 'Muskan…', pause: 2000 },
            { text: "This isn't just a Valentine thing.", pause: 2200 },
            { text: "I'm choosing you - today, and every day I'm allowed to.", pause: 2200 },
            { text: 'No pressure.', pause: 1200 },
            { text: 'No expectations.', pause: 1200 },
            { text: 'Just honesty.', pause: 2500 }
          ]}
          className="font-serif text-2xl md:text-4xl lg:text-5xl font-light text-white/95 text-center"
          lineClassName="mb-6"
          startDelay={800}
        />

        <div className="mt-16 opacity-0 animate-[fadeInFinal_1.5s_ease-in_10s_forwards]">
          <p className="font-display text-3xl md:text-5xl lg:text-6xl font-semibold text-white text-glow-warm text-center mb-20">
            I'd love to build something real with you. ❤️
          </p>
        </div>

        <div className="mt-12 flex justify-center opacity-0 animate-[fadeInFinal_1.5s_ease-in_12s_forwards]">
          <button
            onClick={onEndingClick}
            className="text-xl px-16 py-8 rounded-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-medium premium-shadow-lg transition-all duration-300 hover:scale-105 group animate-gentleGlow"
          >
            <Heart className="inline mr-3 h-6 w-6 group-hover:animate-pulse" fill="currentColor" />
            Accept My Heart
            <Heart className="inline ml-3 h-6 w-6 group-hover:animate-pulse" fill="currentColor" />
          </button>
        </div>

        <div className="mt-20 opacity-0 animate-[fadeInFinal_1.5s_ease-in_14s_forwards] text-center">
          <p className="text-sm md:text-base text-white/70 mb-3 font-light">
            No matter your answer… I'm grateful I felt this.
          </p>
          <p className="text-sm md:text-base text-white/60 font-light italic">
            - From someone who truly cares about you, Muskan
          </p>
        </div>
      </ProposalSurface>

      <style>{`
        @keyframes fadeInFinal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
