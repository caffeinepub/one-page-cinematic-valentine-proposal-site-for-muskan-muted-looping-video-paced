import { useState, useEffect } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Line {
  text: string;
  pause: number; // milliseconds to pause after this line
}

interface PacedRevealProps {
  lines: Line[];
  className?: string;
  lineClassName?: string;
  startDelay?: number;
}

export default function PacedReveal({
  lines,
  className = '',
  lineClassName = '',
  startDelay = 0
}: PacedRevealProps) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      // Show all lines immediately if reduced motion is preferred
      setVisibleLines(lines.map((_, i) => i));
      return;
    }

    let currentDelay = startDelay;
    const timeouts: NodeJS.Timeout[] = [];

    lines.forEach((line, index) => {
      const timeout = setTimeout(() => {
        setVisibleLines((prev) => [...prev, index]);
      }, currentDelay);
      
      timeouts.push(timeout);
      currentDelay += line.pause;
    });

    return () => {
      timeouts.forEach((timeout) => clearTimeout(timeout));
    };
  }, [lines, startDelay, prefersReducedMotion]);

  return (
    <div className={className}>
      {lines.map((line, index) => (
        <div
          key={index}
          className={`${lineClassName} transition-all duration-1000 ${
            visibleLines.includes(index)
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
        >
          {line.text}
        </div>
      ))}
    </div>
  );
}
