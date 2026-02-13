import { Button } from '@/components/ui/button';
import { ComponentProps } from 'react';

interface ProposalButtonProps extends Omit<ComponentProps<typeof Button>, 'variant'> {
  variant?: 'primary' | 'accent';
}

export default function ProposalButton({ 
  variant = 'primary', 
  className = '', 
  children,
  ...props 
}: ProposalButtonProps) {
  const baseStyles = "text-xl px-12 py-7 rounded-full font-medium transition-all duration-300 hover:scale-105";
  
  const variantStyles = {
    primary: "bg-primary hover:bg-primary/90 text-primary-foreground glow-ring hover:shadow-glow",
    accent: "bg-accent hover:bg-accent/90 text-accent-foreground glow-ring-warm hover:shadow-glow-warm"
  };

  return (
    <Button
      size="lg"
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Button>
  );
}
