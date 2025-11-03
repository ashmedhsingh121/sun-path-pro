import { useState, useEffect, useCallback } from "react";
import { Save, Share2, Clock, Zap, Compass, Sun, Sunrise, Sunset, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { LocationInput } from "./LocationInput";
import { SunVisualization } from "./SunVisualization";
import { InteractiveMap } from "./InteractiveMap";
import { AnimatedCard } from "./AnimatedCard";
import { MetricsCard } from "./MetricsCard";
import { ExpandableSection } from "./ExpandableSection";
import { TiltVisualizer } from "./TiltVisualizer";
import { IoTConfiguration } from "./IoTConfiguration";
import { calculateSunPosition, type Location, type SunPosition } from "@/lib/sunCalc";

export const SunTracker = () => {
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [sunPosition, setSunPosition] = useState<SunPosition | null>(null);
  const [isRealTime, setIsRealTime] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { toast } = useToast();

  useEffect(() => {
    if (!currentLocation) return;

    const updateSunPosition = () => {
      const position = calculateSunPosition(currentLocation, selectedDate);
      setSunPosition(position);
    };

    updateSunPosition();

    let interval: NodeJS.Timeout | null = null;
    if (isRealTime) {
      interval = setInterval(() => {
        setSelectedDate(new Date());
        updateSunPosition();
      }, 30000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [currentLocation, selectedDate, isRealTime]);

  const handleLocationChange = useCallback((location: Location) => {
    setCurrentLocation(location);
    setSelectedDate(new Date());
  }, []);

  const handleMapLocationChange = useCallback((lat: number, lng: number) => {
    const location = {
      lat,
      lng,
      name: `${lat.toFixed(4)}, ${lng.toFixed(4)}`
    };
    setCurrentLocation(location);
  }, []);

  const handleSaveLocation = useCallback(() => {
    if (!currentLocation) return;

    try {
      const savedLocations = JSON.parse(localStorage.getItem('solarTracker_locations') || '[]');
      const newLocation = {
        ...currentLocation,
        id: Date.now(),
        savedAt: new Date().toISOString()
      };
      
      savedLocations.push(newLocation);
      localStorage.setItem('solarTracker_locations', JSON.stringify(savedLocations));
      
      toast({
        title: "Location saved",
        description: `${currentLocation.name || 'Location'} has been saved to your dashboard.`,
      });
    } catch (error) {
      toast({
        title: "Save failed",
        description: "Could not save location. Please check your browser settings.",
        variant: "destructive",
      });
    }
  }, [currentLocation, toast]);

  const handleShare = useCallback(() => {
    if (!currentLocation || !sunPosition) return;

    const shareData = {
      lat: currentLocation.lat,
      lng: currentLocation.lng,
      azimuth: sunPosition.azimuth,
      altitude: sunPosition.altitude,
      tilt: sunPosition.tiltRecommendation,
      time: selectedDate.toISOString()
    };

    const shareUrl = `${window.location.origin}?data=${encodeURIComponent(JSON.stringify(shareData))}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Solar Panel Alignment',
        text: `Optimal alignment: ${sunPosition.azimuth.toFixed(1)}° azimuth, ${sunPosition.tiltRecommendation.toFixed(1)}° tilt`,
        url: shareUrl
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Share link copied",
        description: "Panel alignment data copied to clipboard.",
      });
    }
  }, [currentLocation, sunPosition, selectedDate, toast]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <section id="tracker" className="py-20 bg-gradient-to-b from-background via-muted/20 to-background">
      <div className="container mx-auto px-4">
        <AnimatedCard delay={100}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 bg-gradient-to-r from-charcoal via-sky-blue to-forest-green bg-clip-text text-transparent">
              Solar Panel Tracker
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Get real-time sun position and optimal panel alignment for maximum energy capture.
            </p>
          </div>
        </AnimatedCard>

        <div className="max-w-7xl mx-auto">
          <AnimatedCard delay={200}>
            <div className="mb-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <LocationInput 
                  onLocationChange={handleLocationChange}
                  className="h-fit"
                />
                
                {currentLocation && (
                  <AnimatedCard delay={300}>
                    <InteractiveMap
                      location={currentLocation}
                      onLocationChange={handleMapLocationChange}
                      className="h-96 lg:h-full min-h-[400px]"
                    />
                  </AnimatedCard>
                )}
              </div>
            </div>
          </AnimatedCard>

          {currentLocation && sunPosition ? (
            <div className="space-y-12">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricsCard
                  title="Azimuth"
                  value={sunPosition.azimuth}
                  unit="°"
                  icon={Compass}
                  iconColor="bg-sky-blue"
                  delay={400}
                  description="Compass direction"
                />
                
                <MetricsCard
                  title="Altitude"
                  value={sunPosition.altitude}
                  unit="°"
                  icon={Sun}
                  iconColor="bg-sun-yellow"
                  delay={500}
                  description="Sun elevation"
                />
                
                <MetricsCard
                  title="Tilt Angle"
                  value={sunPosition.tiltRecommendation}
                  unit="°"
                  icon={RotateCcw}
                  iconColor="bg-forest-green"
                  delay={600}
                  description="Recommended tilt"
                />
                
                <MetricsCard
                  title="Efficiency"
                  value={sunPosition.efficiencyEstimate}
                  unit="%"
                  icon={Zap}
                  iconColor="bg-gradient-to-r from-forest-green to-sun-yellow"
                  bgColor="bg-accent/10"
                  delay={700}
                  description="Estimated output"
                />
              </div>

              <Separator className="my-12" />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AnimatedCard delay={800}>
                  <Card className="p-8 bg-gradient-to-br from-background to-muted/30 border-0 shadow-medium">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-heading font-semibold mb-3 text-foreground">
                        Live Sun Position
                      </h3>
                      <p className="text-muted-foreground">
                        {currentLocation.name || `${currentLocation.lat.toFixed(4)}, ${currentLocation.lng.toFixed(4)}`}
                      </p>
                      <Badge variant={isRealTime ? "default" : "secondary"} className="mt-2">
                        {isRealTime ? "🔴 Live" : "⏸️ Static"}
                      </Badge>
                    </div>
                    
                    <SunVisualization 
                      sunPosition={{
                        azimuth: sunPosition.azimuth,
                        altitude: sunPosition.altitude
                      }}
                      className="h-80"
                    />
                  </Card>
                </AnimatedCard>

                <AnimatedCard delay={900}>
                  <Card className="p-8 bg-gradient-to-br from-background to-muted/30 border-0 shadow-medium">
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-heading font-semibold mb-3 text-foreground">
                        Panel Orientation
                      </h3>
                      <p className="text-muted-foreground">
                        3D visualization of optimal panel position
                      </p>
                    </div>
                    
                    <div className="flex justify-center">
                      <TiltVisualizer
                        tiltAngle={sunPosition.tiltRecommendation}
                        azimuth={sunPosition.azimuth}
                        className="h-80"
                      />
                    </div>
                  </Card>
                </AnimatedCard>
              </div>

              <Separator className="my-12" />

              <div className="space-y-6">
                <ExpandableSection
                  title="☀️ Today's Sun Schedule"
                  delay={1000}
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-500/10 to-yellow-500/10 rounded-xl">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center">
                        <Sunrise className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground font-medium">Sunrise</p>
                        <p className="text-xl font-bold text-foreground">{formatTime(sunPosition.sunrise)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-yellow-500/10 to-sun-yellow/10 rounded-xl">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-yellow-500 to-sun-yellow flex items-center justify-center">
                        <Sun className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground font-medium">Solar Noon</p>
                        <p className="text-xl font-bold text-foreground">{formatTime(sunPosition.solarNoon)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-sun-yellow/10 to-orange-600/10 rounded-xl">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-sun-yellow to-orange-600 flex items-center justify-center">
                        <Sunset className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground font-medium">Sunset</p>
                        <p className="text-xl font-bold text-foreground">{formatTime(sunPosition.sunset)}</p>
                      </div>
                    </div>
                  </div>
                </ExpandableSection>

                {/* ⚙️ Advanced Settings & IoT Integration (Export Options removed) */}
                <ExpandableSection
                  title="⚙️ Advanced Settings & IoT Integration"
                  delay={1100}
                >
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-6 bg-muted/30 rounded-xl">
                        <h4 className="font-semibold mb-3 text-foreground">Hardware Integration</h4>
                        <p className="text-sm text-muted-foreground mb-4">
                          Connect your panel actuators for automatic positioning.
                        </p>
                        <div className="space-y-3">
                          <div className="p-3 bg-background rounded-lg font-mono text-xs text-muted-foreground">
                            POST /api/actuator<br/>
                            {`{ "azimuth": ${sunPosition.azimuth.toFixed(1)}, "tilt": ${sunPosition.tiltRecommendation.toFixed(1)} }`}
                          </div>
                          <IoTConfiguration />
                        </div>
                      </div>
                    </div>
                  </div>
                </ExpandableSection>
              </div>

              <Separator className="my-12" />

              <AnimatedCard delay={1200}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="location"
                    size="lg"
                    className="px-8 py-4 text-lg shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105"
                    onClick={handleSaveLocation}
                  >
                    <Save className="w-5 h-5 mr-3" />
                    Save Site
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-4 text-lg border-2 hover:shadow-medium transition-all duration-300"
                    onClick={handleShare}
                  >
                    <Share2 className="w-5 h-5 mr-3" />
                    Share Configuration
                  </Button>
                </div>
              </AnimatedCard>
            </div>
          ) : (
            <AnimatedCard delay={400}>
              <Card className="p-16 text-center bg-gradient-to-br from-background to-muted/30 border-0 shadow-soft">
                <div className="max-w-md mx-auto">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-sun-yellow/20 to-sky-blue/20 rounded-full flex items-center justify-center">
                    <Sun className="w-10 h-10 text-muted-foreground/50" />
                  </div>
                  <h3 className="text-2xl font-heading font-semibold mb-4 text-foreground">
                    Set Your Location
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Enter your location to start tracking the sun and get personalized panel alignment recommendations.
                  </p>
                </div>
              </Card>
            </AnimatedCard>
          )}
        </div>
      </div>
    </section>
  );
};
