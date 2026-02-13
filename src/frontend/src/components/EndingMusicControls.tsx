import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

interface EndingMusicControlsProps {
  triggerPlay: boolean;
}

export default function EndingMusicControls({ triggerPlay }: EndingMusicControlsProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Create audio element
    const audio = new Audio('/assets/romantic-ending.mp3');
    audio.loop = true;
    audio.volume = 0.5;
    
    audio.addEventListener('canplaythrough', () => {
      setIsLoaded(true);
    });
    
    audio.addEventListener('error', () => {
      setHasError(true);
      setIsLoaded(false);
    });

    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  useEffect(() => {
    if (triggerPlay && audioRef.current && isLoaded && !hasError) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setHasError(true);
        });
    }
  }, [triggerPlay, isLoaded, hasError]);

  const togglePlay = () => {
    if (!audioRef.current || hasError) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setHasError(true);
        });
    }
  };

  const toggleMute = () => {
    if (!audioRef.current || hasError) return;
    
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Don't render if there's an error or not loaded
  if (hasError || !isLoaded) {
    return null;
  }

  return (
    <div className="fixed bottom-8 right-8 z-30 flex gap-2 animate-[fadeIn_0.5s_ease-in]">
      <Button
        onClick={togglePlay}
        size="icon"
        variant="outline"
        className="rounded-full bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 text-white shadow-lg"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
      </Button>
      
      <Button
        onClick={toggleMute}
        size="icon"
        variant="outline"
        className="rounded-full bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/20 text-white shadow-lg"
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
      >
        {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </Button>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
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
