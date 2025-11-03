import { LucideIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { AnimatedCard } from './AnimatedCard';

interface MetricsCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  iconColor: string;
  bgColor?: string;
  delay?: number;
  description?: string;
}

export const MetricsCard = ({
  title,
  value,
  unit,
  icon: Icon,
  iconColor,
  bgColor = 'bg-muted/50',
  delay = 0,
  description
}: MetricsCardProps) => {
  return (
    <AnimatedCard delay={delay} animation="fade-up">
      <Card className={`p-6 ${bgColor} border-0 shadow-soft hover:shadow-medium hover-lift transition-all duration-300 group`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-full ${iconColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-5 h-5 text-white transition-transform duration-300 group-hover:rotate-12" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  {title}
                </h3>
                {description && (
                  <p className="text-xs text-muted-foreground/70 mt-1">
                    {description}
                  </p>
                )}
              </div>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-foreground font-heading">
                  {typeof value === 'number' ? value.toFixed(1) : value}
                </span>
                {unit && (
                  <span className="text-lg text-muted-foreground font-medium">
                    {unit}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </AnimatedCard>
  );
};