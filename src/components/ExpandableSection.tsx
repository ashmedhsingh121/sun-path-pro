import { useState, ReactNode } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AnimatedCard } from './AnimatedCard';

interface ExpandableSectionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  delay?: number;
  className?: string;
}

export const ExpandableSection = ({
  title,
  children,
  defaultOpen = false,
  delay = 0,
  className = ''
}: ExpandableSectionProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <AnimatedCard delay={delay} className={className}>
      <Card className="border-0 shadow-soft overflow-hidden hover:shadow-medium transition-all duration-300">
        <Button
          variant="ghost"
          className="w-full p-6 flex items-center justify-between text-left hover:bg-muted/30 transition-all duration-300 group"
          onClick={() => setIsOpen(!isOpen)}
        >
          <h3 className="text-lg font-heading font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>
          <div className={`transition-all duration-300 ease-out ${isOpen ? 'rotate-180' : 'rotate-0'}`}>
            <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
          </div>
        </Button>
        
        <div 
          className={`overflow-hidden transition-all duration-500 ease-out ${
            isOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="p-6 pt-0 border-t border-border/50 animate-fade-in">
            {children}
          </div>
        </div>
      </Card>
    </AnimatedCard>
  );
};