import { useState } from 'react';
import BackgroundVideo from './BackgroundVideo';
import StorySections from './StorySections';
import SecretFinalState from './SecretFinalState';
import EndingMusicControls from './EndingMusicControls';
import FullScreenHeartFinale from './FullScreenHeartFinale';
import ScreenTransition from './ScreenTransition';

export default function ValentinePage() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [showFinalState, setShowFinalState] = useState(false);
  const [showMusicControls, setShowMusicControls] = useState(false);
  const [showHeartFinale, setShowHeartFinale] = useState(false);
  const [triggerMusic, setTriggerMusic] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  const totalScreens = 6; // 5 story sections + 1 final state

  const handleNext = () => {
    if (currentScreen < totalScreens - 1) {
      setDirection('forward');
      setCurrentScreen(currentScreen + 1);
    }
  };

  const handleBack = () => {
    if (currentScreen > 0) {
      setDirection('backward');
      setCurrentScreen(currentScreen - 1);
    }
  };

  const handleAnswerClick = () => {
    setDirection('forward');
    setShowFinalState(true);
    setCurrentScreen(5); // Move to final screen
  };

  const handleEndingClick = () => {
    setShowMusicControls(true);
    setShowHeartFinale(true);
    setTriggerMusic(true);
  };

  // Screen 3 (index 2) gets the cinematic zoom emphasis
  const isSection3Active = currentScreen === 2;
  // Warm overlay when final state is shown
  const isWarmOverlay = showFinalState;

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <BackgroundVideo isSection3Active={isSection3Active} isWarmOverlay={isWarmOverlay} />
      
      <div className="relative z-10 min-h-screen">
        <ScreenTransition transitionKey={currentScreen} direction={direction}>
          {currentScreen < 5 ? (
            <StorySections 
              currentScreen={currentScreen}
              onAnswerClick={handleAnswerClick}
              onNext={handleNext}
              onBack={handleBack}
              totalScreens={5}
            />
          ) : (
            <SecretFinalState onEndingClick={handleEndingClick} />
          )}
        </ScreenTransition>
      </div>

      {showHeartFinale && <FullScreenHeartFinale />}
      {showMusicControls && <EndingMusicControls triggerPlay={triggerMusic} />}
    </div>
  );
}
