import PacedReveal from './PacedReveal';
import HeartBurst from './HeartBurst';
import ProposalButton from './ProposalButtons';
import ProposalNav from './ProposalNav';
import ProposalSurface from './ProposalSurface';
import { useState } from 'react';

interface StorySectionsProps {
  currentScreen: number;
  onAnswerClick: () => void;
  onNext: () => void;
  onBack: () => void;
  totalScreens: number;
}

export default function StorySections({ 
  currentScreen, 
  onAnswerClick, 
  onNext, 
  onBack,
  totalScreens 
}: StorySectionsProps) {
  const [showHearts, setShowHearts] = useState(false);

  const handleButtonClick = () => {
    setShowHearts(true);
    setTimeout(() => {
      onAnswerClick();
      setShowHearts(false);
    }, 2000);
  };

  const screens = [
    // Screen 0 - The Beginning
    {
      content: (
        <div className="text-center px-6 max-w-3xl">
          <PacedReveal
            lines={[
              { text: 'Hey Muskan…', pause: 1800 },
              { text: "I don't know when it started.", pause: 1800 },
              { text: 'But somewhere along the way…', pause: 1200 },
              { text: 'You became my favorite thought.', pause: 2000 }
            ]}
            className="font-display text-3xl md:text-5xl lg:text-6xl font-light text-white/95 tracking-wide"
            lineClassName="mb-6"
          />
        </div>
      ),
      showNext: true,
      nextDelay: 6800
    },
    // Screen 1 - What She Means
    {
      content: (
        <ProposalSurface className="backdrop-blur-xl">
          <PacedReveal
            lines={[
              { text: 'Some people enter your life quietly.', pause: 1500 },
              { text: 'And suddenly, nothing feels the same without them.', pause: 1800 },
              { text: 'You became my calm.', pause: 1200 },
              { text: 'My comfort.', pause: 1200 },
              { text: 'My safe place.', pause: 2000 }
            ]}
            className="font-serif text-2xl md:text-4xl lg:text-5xl font-light text-white/95 text-center"
            lineClassName="mb-5"
            startDelay={500}
          />
        </ProposalSurface>
      ),
      showNext: true,
      nextDelay: 8200
    },
    // Screen 2 - Honest Confession
    {
      content: (
        <div className="text-center px-6 max-w-3xl">
          <PacedReveal
            lines={[
              { text: "This isn't perfect.", pause: 1500 },
              { text: 'And neither am I.', pause: 1500 },
              { text: 'But every word here is real.', pause: 2000 }
            ]}
            className="font-display text-2xl md:text-4xl lg:text-5xl font-medium text-white/95 text-glow-subtle"
            lineClassName="mb-5"
            startDelay={500}
          />
        </div>
      ),
      showNext: true,
      nextDelay: 5500
    },
    // Screen 3 - Vulnerability
    {
      content: (
        <ProposalSurface className="backdrop-blur-xl">
          <PacedReveal
            lines={[
              { text: 'I could keep this to myself…', pause: 1500 },
              { text: 'Or I could be brave for once.', pause: 1500 },
              { text: 'So here I am.', pause: 2000 }
            ]}
            className="font-serif text-2xl md:text-4xl lg:text-5xl font-light text-white/95 text-center"
            lineClassName="mb-5"
            startDelay={500}
          />
        </ProposalSurface>
      ),
      showNext: true,
      nextDelay: 5500
    },
    // Screen 4 - The Question
    {
      content: (
        <div className="text-center px-6 max-w-4xl">
          <PacedReveal
            lines={[
              { text: 'Muskan, will you be my Valentine? 💖', pause: 2500 }
            ]}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold text-white text-glow mb-12"
            lineClassName="mb-8"
            startDelay={500}
          />
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-16 opacity-0 animate-[fadeIn_1s_ease-in_3s_forwards]">
            <ProposalButton
              onClick={handleButtonClick}
              variant="primary"
            >
              Yes 💗
            </ProposalButton>
            <ProposalButton
              onClick={handleButtonClick}
              variant="accent"
            >
              Always 💍
            </ProposalButton>
          </div>
        </div>
      ),
      showNext: false,
      nextDelay: 0
    }
  ];

  const currentScreenData = screens[currentScreen];

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="flex-1 flex items-center justify-center w-full">
          {currentScreenData.content}
        </div>

        {/* Navigation Controls */}
        <ProposalNav
          showBack={currentScreen > 0}
          showNext={currentScreenData.showNext}
          onBack={onBack}
          onNext={onNext}
          nextDelay={currentScreenData.nextDelay}
          currentScreen={currentScreen}
          totalScreens={totalScreens}
        />
      </div>

      {showHearts && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <HeartBurst />
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </>
  );
}
