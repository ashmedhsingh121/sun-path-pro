import { ReactNode, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  animation?: 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale-in';
}

export const AnimatedCard = forwardRef<HTMLDivElement, AnimatedCardProps>(
  ({ children, className = '', delay = 0, animation = 'fade-up' }, externalRef) => {
    const { elementRef, isVisible } = useScrollAnimation();

    const animationClasses = {
      'fade-up': isVisible 
        ? 'opacity-100 translate-y-0' 
        : 'opacity-0 translate-y-8',
      'fade-in': isVisible 
        ? 'opacity-100' 
        : 'opacity-0',
      'slide-left': isVisible 
        ? 'opacity-100 translate-x-0' 
        : 'opacity-0 translate-x-8',
      'slide-right': isVisible 
        ? 'opacity-100 translate-x-0' 
        : 'opacity-0 -translate-x-8',
      'scale-in': isVisible 
        ? 'opacity-100 scale-100' 
        : 'opacity-0 scale-95'
    };

    return (
      <div
        ref={externalRef || elementRef}
        className={cn(
          'transition-all duration-700 ease-out transform-gpu',
          animationClasses[animation],
          className
        )}
        style={{
          transitionDelay: `${delay}ms`,
        }}
      >
        {children}
      </div>
    );
  }
);

AnimatedCard.displayName = 'AnimatedCard';