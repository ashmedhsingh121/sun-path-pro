import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { AnimatedSunHero } from "@/components/AnimatedSunHero";
import { SunTracker } from "@/components/SunTracker";
import { Dashboard } from "@/components/Dashboard";
import { About } from "@/components/About";

const Index = () => {
  const [showTracker, setShowTracker] = useState(false);
  const [isLocationActive, setIsLocationActive] = useState(false);

  useEffect(() => {
    // Check if user has location data
    const hasLocationData = localStorage.getItem('currentLocation') || 
                           localStorage.getItem('solarLocations');
    setIsLocationActive(!!hasLocationData);
  }, []);

  const handleStartTracking = () => {
    setShowTracker(true);
    setIsLocationActive(true);
    // Smooth scroll to tracker section
    setTimeout(() => {
      document.getElementById('tracker')?.scrollIntoView({ 
        behavior: 'smooth' 
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header isLocationActive={isLocationActive} />
      <AnimatedSunHero onStartTracking={handleStartTracking} />
      <SunTracker />
      <Dashboard />
      <About />
    </div>
  );
};

export default Index;
