import { useState, useEffect } from "react";
import { MapPin, Compass, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCard } from "./AnimatedCard";

export const AnimatedSunHero = ({ onStartTracking }: { onStartTracking: () => void }) => {
  const [sunPosition, setSunPosition] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSunPosition(prev => (prev + 0.5) % 360);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const sunX = 150 + 120 * Math.cos((sunPosition - 90) * Math.PI / 180);
  const sunY = 150 + 60 * Math.sin((sunPosition - 90) * Math.PI / 180);

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-sky-blue/5 to-forest-green/5">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-32 h-32 rounded-full bg-sun-yellow/10 animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-24 h-24 rounded-full bg-sky-blue/10 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-20">
          <svg width="384" height="384" viewBox="0 0 300 300" className="w-full h-full">
            <defs>
              <radialGradient id="heroSkyGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="hsl(197, 100%, 70%)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="hsl(197, 100%, 47%)" stopOpacity="0.1" />
              </radialGradient>
              
              <radialGradient id="heroSunGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="hsl(48, 100%, 75%)" />
                <stop offset="70%" stopColor="hsl(48, 100%, 65%)" />
                <stop offset="100%" stopColor="hsl(48, 95%, 55%)" />
              </radialGradient>
            </defs>
            
            {/* Sky circle */}
            <circle cx="150" cy="150" r="140" fill="url(#heroSkyGradient)" />
            
            {/* Sun path arc */}
            <path
              d="M 30 150 Q 150 90 270 150"
              fill="none"
              stroke="hsl(48, 100%, 65%)"
              strokeWidth="2"
              strokeDasharray="8,4"
              className="opacity-40"
            />
            
            {/* Animated sun */}
            <circle
              cx={sunX}
              cy={sunY}
              r="16"
              fill="url(#heroSunGradient)"
              className="drop-shadow-lg filter"
            />
            
            {/* Animated sun rays */}
            <g>
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                <line
                  key={angle}
                  x1={sunX}
                  y1={sunY - 24}
                  x2={sunX}
                  y2={sunY - 32}
                  stroke="hsl(48, 100%, 65%)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  transform={`rotate(${angle + sunPosition * 0.5} ${sunX} ${sunY})`}
                  className="opacity-80"
                />
              ))}
            </g>
          </svg>
        </div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-5xl mx-auto">
          <AnimatedCard delay={200} animation="fade-up">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-charcoal via-sky-blue to-forest-green bg-clip-text text-transparent">
                Aim True.
              </span>
              <br />
              <span className="text-sun-yellow drop-shadow-sm">
                Capture More Sun.
              </span>
            </h1>
          </AnimatedCard>
          
          <AnimatedCard delay={400} animation="fade-up">
            <p className="text-xl md:text-2xl lg:text-3xl mb-12 text-muted-foreground font-body max-w-4xl mx-auto leading-relaxed">
              Interactive sun-tracking guidance that helps you align your panels for 
              <span className="text-forest-green font-semibold"> maximum output</span> — 
              enter your location and start tracking.
            </p>
          </AnimatedCard>
          
          <AnimatedCard delay={600} animation="scale-in">
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Button 
                variant="hero" 
                size="lg" 
                className="text-xl px-10 py-6 h-auto shadow-strong hover:shadow-xl transition-all duration-300 hover:scale-105"
                onClick={onStartTracking}
              >
                <Compass className="w-6 h-6 mr-3" />
                Track My Location
              </Button>
              
            </div>
          </AnimatedCard>
          
          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <AnimatedCard delay={800} animation="fade-up">
              <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-soft hover:shadow-medium transition-all duration-500 group">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sun-yellow to-sun-yellow/60 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Sun className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-4 text-foreground">Real-time Tracking</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Live sun position calculations with smooth animations and precise guidance for optimal energy capture.
                </p>
              </div>
            </AnimatedCard>
            
            <AnimatedCard delay={1000} animation="fade-up">
              <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-soft hover:shadow-medium transition-all duration-500 group">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sky-blue to-sky-blue/60 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <Compass className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-4 text-foreground">Smart Alignment</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Optimal tilt and azimuth recommendations with seasonal adjustments for maximum energy yield.
                </p>
              </div>
            </AnimatedCard>
            
            <AnimatedCard delay={1200} animation="fade-up">
              <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-soft hover:shadow-medium transition-all duration-500 group">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-forest-green to-forest-green/60 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-4 text-foreground">Multi-site Support</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Save and manage multiple panel locations with detailed analytics and comparison tools.
                </p>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </section>
  );
};