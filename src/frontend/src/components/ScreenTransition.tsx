import { ReactNode } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface ScreenTransitionProps {
  children: ReactNode;
  transitionKey: string | number;
  direction?: 'forward' | 'backward';
}

export default function ScreenTransition({ 
  children, 
  transitionKey,
  direction = 'forward'
}: ScreenTransitionProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Use simple fade for reduced motion, cinematic transition otherwise
  const animationClass = prefersReducedMotion 
    ? 'animate-simpleFade'
    : direction === 'forward' 
      ? 'animate-cinematicEnter' 
      : 'animate-cinematicEnterReverse';

  return (
    <div key={transitionKey} className={animationClass}>
      {children}
    </div>
  );
}
