import { useState, useEffect } from "react";
import { TrendingUp, MapPin, Calendar, Settings } from "lucide-react";
import { MetricsCard } from "./MetricsCard";
import { AnimatedCard } from "./AnimatedCard";

export const Dashboard = () => {
  const [savedLocations, setSavedLocations] = useState([]);

  useEffect(() => {
    const locations = JSON.parse(localStorage.getItem('solarLocations') || '[]');
    setSavedLocations(locations);
  }, []);

  return (
    <section id="dashboard" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <AnimatedCard delay={200} animation="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
              Solar Dashboard
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Monitor your saved locations, track efficiency trends, and optimize your solar energy capture.
            </p>
          </div>
        </AnimatedCard>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <AnimatedCard delay={400} animation="scale-in">
            <MetricsCard
              title="Saved Locations"
              value={savedLocations.length.toString()}
              icon={MapPin}
              iconColor="text-sky-blue"
              unit="sites"
            />
          </AnimatedCard>
          
          <AnimatedCard delay={600} animation="scale-in">
            <MetricsCard
              title="Today's Efficiency"
              value="87.3"
              icon={TrendingUp}
              iconColor="text-forest-green"
              unit="%"
            />
          </AnimatedCard>
          
          <AnimatedCard delay={800} animation="scale-in">
            <MetricsCard
              title="Active Tracking"
              value={savedLocations.filter(loc => loc.active).length.toString()}
              icon={Settings}
              iconColor="text-sun-yellow"
              unit="panels"
            />
          </AnimatedCard>
        </div>

        {/* Saved Locations List */}
        {savedLocations.length > 0 && (
          <AnimatedCard delay={1000} animation="fade-up">
            <div className="bg-background rounded-2xl p-8 shadow-medium border border-border">
              <h3 className="text-2xl font-heading font-bold mb-6 text-foreground">Your Solar Sites</h3>
              <div className="grid gap-4">
                {savedLocations.map((location, index) => (
                  <div key={index} className="p-6 bg-muted/30 rounded-xl border border-border/50">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-semibold text-foreground">{location.name || `Site ${index + 1}`}</h4>
                        <p className="text-sm text-muted-foreground">
                          {location.lat?.toFixed(4)}, {location.lng?.toFixed(4)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Last Updated</p>
                        <p className="text-sm font-medium text-foreground">
                          {new Date(location.timestamp || Date.now()).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedCard>
        )}

        {savedLocations.length === 0 && (
          <AnimatedCard delay={1000} animation="fade-up">
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Saved Locations</h3>
              <p className="text-muted-foreground">Start tracking your first solar panel location to see it here.</p>
            </div>
          </AnimatedCard>
        )}
      </div>
    </section>
  );
};