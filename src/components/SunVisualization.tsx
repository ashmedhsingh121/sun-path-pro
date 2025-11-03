import { useEffect, useRef } from "react";
import { Sun, Compass } from "lucide-react";

interface SunPosition {
  azimuth: number;
  altitude: number;
}

interface SunVisualizationProps {
  sunPosition: SunPosition;
  isDemo?: boolean;
  className?: string;
}

export const SunVisualization = ({ 
  sunPosition, 
  isDemo = false, 
  className = "" 
}: SunVisualizationProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const sunRef = useRef<SVGCircleElement>(null);
  
  useEffect(() => {
    if (sunRef.current && !isDemo) {
      // Convert sun position to SVG coordinates
      const { azimuth, altitude } = sunPosition;
      
      // Center of the circle
      const centerX = 150;
      const centerY = 150;
      const radius = 120;
      
      // Convert altitude to radius (0° = edge, 90° = center)
      const sunRadius = radius * (1 - altitude / 90);
      
      // Convert azimuth to angle (0° = North = top, clockwise)
      const angleRad = ((azimuth - 90) * Math.PI) / 180;
      
      const x = centerX + sunRadius * Math.cos(angleRad);
      const y = centerY + sunRadius * Math.sin(angleRad);
      
      // Smooth animation to new position with enhanced easing
      sunRef.current.style.transition = 'cx 800ms cubic-bezier(0.22, 0.9, 0.28, 1), cy 800ms cubic-bezier(0.22, 0.9, 0.28, 1)';
      sunRef.current.setAttribute('cx', x.toString());
      sunRef.current.setAttribute('cy', y.toString());
      
      // Add subtle glow effect based on altitude
      const glowIntensity = Math.max(0.3, altitude / 90);
      sunRef.current.style.filter = `drop-shadow(0 0 ${8 * glowIntensity}px hsl(48, 100%, 65%))`;
    }
  }, [sunPosition, isDemo]);
  
  // Create sun path arc for visualization
  const createSunPath = () => {
    const centerX = 150;
    const centerY = 150;
    const radius = 100;
    
    // Create a simplified daily sun path (elliptical)
    const pathData = `M ${centerX - radius} ${centerY} 
                     Q ${centerX} ${centerY - 60} ${centerX + radius} ${centerY}`;
    
    return pathData;
  };
  
  return (
    <div className={`relative ${className}`}>
      <svg
        ref={svgRef}
        width="300"
        height="300"
        viewBox="0 0 300 300"
        className="w-full h-full"
      >
        {/* Sky gradient background */}
        <defs>
          <radialGradient id="skyGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(197, 100%, 70%)" />
            <stop offset="100%" stopColor="hsl(197, 100%, 47%)" />
          </radialGradient>
          
          <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(48, 100%, 75%)" />
            <stop offset="70%" stopColor="hsl(48, 100%, 65%)" />
            <stop offset="100%" stopColor="hsl(48, 95%, 55%)" />
          </radialGradient>
        </defs>
        
        {/* Sky circle */}
        <circle
          cx="150"
          cy="150"
          r="140"
          fill="url(#skyGradient)"
          className="opacity-20"
        />
        
        {/* Compass directions */}
        <g className="text-xs font-medium fill-charcoal">
          <text x="150" y="20" textAnchor="middle" className="fill-muted-foreground">N</text>
          <text x="280" y="155" textAnchor="middle" className="fill-muted-foreground">E</text>
          <text x="150" y="290" textAnchor="middle" className="fill-muted-foreground">S</text>
          <text x="20" y="155" textAnchor="middle" className="fill-muted-foreground">W</text>
        </g>
        
        {/* Sun path */}
        <path
          d={createSunPath()}
          fill="none"
          stroke="hsl(48, 100%, 65%)"
          strokeWidth="2"
          strokeDasharray="5,5"
          className="opacity-60"
        />
        
        {/* Altitude circles */}
        <circle cx="150" cy="150" r="120" fill="none" stroke="white" strokeWidth="1" className="opacity-30" />
        <circle cx="150" cy="150" r="80" fill="none" stroke="white" strokeWidth="1" className="opacity-20" />
        <circle cx="150" cy="150" r="40" fill="none" stroke="white" strokeWidth="1" className="opacity-20" />
        
        {/* Sun position */}
        <circle
          ref={sunRef}
          cx="150"
          cy="90"
          r="12"
          fill="url(#sunGradient)"
          className={`drop-shadow-lg ${isDemo ? 'animate-sun-orbit' : 'sun-path'}`}
          style={{ transformOrigin: '150px 150px' }}
        />
        
        {/* Sun rays */}
        <g className={`${isDemo ? 'animate-sun-orbit' : ''}`} style={{ transformOrigin: '150px 150px' }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1="150"
              y1="78"
              x2="150"
              y2="68"
              stroke="hsl(48, 100%, 65%)"
              strokeWidth="2"
              strokeLinecap="round"
              transform={`rotate(${angle} 150 90)`}
              className="opacity-80"
            />
          ))}
        </g>
        
        {/* Compass needle overlay with enhanced animation */}
        <g className="compass-needle">
          <line
            x1="150"
            y1="150"
            x2="150"
            y2="50"
            stroke="hsl(0, 84%, 60%)"
            strokeWidth="4"
            strokeLinecap="round"
            transform={`rotate(${sunPosition.azimuth} 150 150)`}
            className="drop-shadow-sm"
            style={{ 
              transition: 'transform 800ms cubic-bezier(0.22, 0.9, 0.28, 1)',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
            }}
          />
          <circle
            cx="150"
            cy="150"
            r="8"
            fill="hsl(0, 84%, 60%)"
            className="drop-shadow-sm"
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
          />
        </g>
      </svg>
      
      {/* Position info overlay */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-soft">
        <div className="text-xs font-medium text-charcoal space-y-1">
          <div className="flex items-center gap-2">
            <Compass className="w-3 h-3" />
            <span>Azimuth: {sunPosition.azimuth.toFixed(1)}°</span>
          </div>
          <div className="flex items-center gap-2">
            <Sun className="w-3 h-3" />
            <span>Altitude: {sunPosition.altitude.toFixed(1)}°</span>
          </div>
        </div>
      </div>
    </div>
  );
};