import { Button } from '@/components/ui/button';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface ProposalNavProps {
  showBack: boolean;
  showNext: boolean;
  onBack: () => void;
  onNext: () => void;
  nextDelay?: number;
  currentScreen: number;
  totalScreens: number;
}

export default function ProposalNav({
  showBack,
  showNext,
  onBack,
  onNext,
  nextDelay = 0,
  currentScreen,
  totalScreens
}: ProposalNavProps) {
  return (
    <div className="fixed bottom-8 left-0 right-0 flex justify-center items-center gap-6 px-6 z-20">
      {showBack && (
        <Button
          onClick={onBack}
          variant="outline"
          size="icon"
          className="rounded-full glass-surface border-white/25 hover:bg-white/20 text-white hover:text-white premium-shadow transition-all duration-300 hover:scale-110"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
      )}

      {/* Screen indicator dots */}
      <div className="flex gap-2">
        {Array.from({ length: totalScreens }).map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === currentScreen
                ? 'w-8 bg-white/90 glow-ring'
                : 'w-2 bg-white/30'
            }`}
          />
        ))}
      </div>

      {showNext && (
        <Button
          onClick={onNext}
          variant="outline"
          size="lg"
          className={`rounded-full glass-surface border-white/25 hover:bg-white/20 text-white hover:text-white px-8 premium-shadow transition-all duration-500 hover:scale-105 ${
            nextDelay > 0 
              ? 'opacity-0 animate-[fadeIn_0.5s_ease-in_forwards]' 
              : 'opacity-100'
          }`}
          style={{
            animationDelay: nextDelay > 0 ? `${nextDelay}ms` : undefined
          }}
        >
          Continue
          <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      )}
    </div>
  );
}
