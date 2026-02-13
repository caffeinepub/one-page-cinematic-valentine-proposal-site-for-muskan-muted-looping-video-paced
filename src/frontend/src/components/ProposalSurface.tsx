import { ReactNode } from 'react';

interface ProposalSurfaceProps {
  children: ReactNode;
  className?: string;
}

export default function ProposalSurface({ children, className = '' }: ProposalSurfaceProps) {
  return (
    <div className={`glass-surface premium-shadow rounded-3xl px-8 py-10 md:px-12 md:py-14 max-w-4xl mx-auto ${className}`}>
      {children}
    </div>
  );
}
