import { useEffect, useRef } from 'react';

interface TiltVisualizerProps {
  tiltAngle: number;
  azimuth: number;
  className?: string;
}

export const TiltVisualizer = ({ tiltAngle, azimuth, className = '' }: TiltVisualizerProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const currentTiltRef = useRef(tiltAngle);
  const currentAzimuthRef = useRef(azimuth);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    const animate = () => {
      // Smooth interpolation to target values
      const tiltDiff = tiltAngle - currentTiltRef.current;
      const azimuthDiff = azimuth - currentAzimuthRef.current;
      
      currentTiltRef.current += tiltDiff * 0.1;
      currentAzimuthRef.current += azimuthDiff * 0.1;

      // Clear canvas
      ctx.clearRect(0, 0, width, height);

      // Draw base platform
      ctx.save();
      ctx.translate(centerX, centerY + 20);
      ctx.fillStyle = 'hsl(225, 17%, 25%)';
      ctx.fillRect(-40, -3, 80, 6);
      ctx.restore();

      // Draw solar panel
      ctx.save();
      ctx.translate(centerX, centerY);
      
      // Rotate for azimuth
      ctx.rotate((currentAzimuthRef.current * Math.PI) / 180);
      
      // Apply tilt transformation
      const tiltRad = (currentTiltRef.current * Math.PI) / 180;
      const tiltScale = Math.cos(tiltRad);
      const tiltOffset = Math.sin(tiltRad) * 20;
      
      ctx.transform(1, 0, 0, tiltScale, 0, -tiltOffset);

      // Panel gradient
      const gradient = ctx.createLinearGradient(-35, -20, 35, 20);
      gradient.addColorStop(0, 'hsl(220, 30%, 20%)');
      gradient.addColorStop(0.5, 'hsl(220, 30%, 30%)');
      gradient.addColorStop(1, 'hsl(220, 30%, 15%)');

      // Draw panel
      ctx.fillStyle = gradient;
      ctx.fillRect(-35, -20, 70, 40);

      // Panel cells grid
      ctx.strokeStyle = 'hsl(220, 30%, 40%)';
      ctx.lineWidth = 1;
      for (let i = -30; i <= 30; i += 15) {
        ctx.beginPath();
        ctx.moveTo(i, -20);
        ctx.lineTo(i, 20);
        ctx.stroke();
      }
      for (let i = -15; i <= 15; i += 15) {
        ctx.beginPath();
        ctx.moveTo(-35, i);
        ctx.lineTo(35, i);
        ctx.stroke();
      }

      // Panel border
      ctx.strokeStyle = 'hsl(48, 100%, 65%)';
      ctx.lineWidth = 2;
      ctx.strokeRect(-35, -20, 70, 40);

      ctx.restore();

      // Draw support strut
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate((currentAzimuthRef.current * Math.PI) / 180);
      
      ctx.strokeStyle = 'hsl(225, 17%, 30%)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -Math.sin(tiltRad) * 30 + 20);
      ctx.stroke();
      
      ctx.restore();

      // Continue animation if values are still changing
      if (Math.abs(tiltDiff) > 0.1 || Math.abs(azimuthDiff) > 0.1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [tiltAngle, azimuth]);

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        width={200}
        height={150}
        className="w-full h-full"
        style={{ maxWidth: '200px', maxHeight: '150px' }}
      />
      
      {/* Angle indicators */}
      <div className="absolute bottom-2 left-2 bg-background/90 backdrop-blur-sm rounded px-2 py-1 text-xs">
        <div className="font-medium text-foreground">
          Tilt: {tiltAngle.toFixed(0)}°
        </div>
        <div className="text-muted-foreground">
          Azimuth: {azimuth.toFixed(0)}°
        </div>
      </div>
    </div>
  );
};