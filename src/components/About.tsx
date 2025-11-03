import { Sun, Target, Zap, Shield } from "lucide-react";
import { AnimatedCard } from "./AnimatedCard";

export const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <AnimatedCard delay={200} animation="fade-up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
              About Solar SunTracker
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Maximize your solar energy harvest with precision sun-tracking technology. 
              Our tool helps homeowners, small farms, and businesses optimize their panel alignment for peak efficiency.
            </p>
          </div>
        </AnimatedCard>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          <AnimatedCard delay={400} animation="slide-right">
            <div>
              <h3 className="text-3xl font-heading font-bold mb-6 text-foreground">
                Why Solar Tracking Matters
              </h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Proper panel alignment can increase energy output by 20-35%. Our real-time calculations 
                use proven astronomical algorithms to guide manual adjustments or control automated systems.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Whether you're optimizing a small residential installation or managing multiple commercial 
                sites, precise sun positioning data translates directly to improved energy yield and ROI.
              </p>
            </div>
          </AnimatedCard>
          
          <AnimatedCard delay={600} animation="slide-left">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-background rounded-xl shadow-soft border border-border/50">
                <div className="w-16 h-16 rounded-full sun-gradient flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-charcoal" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Precision Tracking</h4>
                <p className="text-sm text-muted-foreground">±0.1° accuracy using SunCalc algorithms</p>
              </div>
              
              <div className="text-center p-6 bg-background rounded-xl shadow-soft border border-border/50">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sky-blue to-sky-blue/60 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Energy Boost</h4>
                <p className="text-sm text-muted-foreground">Up to 35% increased output potential</p>
              </div>
              
              <div className="text-center p-6 bg-background rounded-xl shadow-soft border border-border/50">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-forest-green to-forest-green/60 flex items-center justify-center mx-auto mb-4">
                  <Sun className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Real-time Data</h4>
                <p className="text-sm text-muted-foreground">Live calculations every second</p>
              </div>
              
              <div className="text-center p-6 bg-background rounded-xl shadow-soft border border-border/50">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-charcoal to-charcoal/60 flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Privacy First</h4>
                <p className="text-sm text-muted-foreground">Data stored locally on your device</p>
              </div>
            </div>
          </AnimatedCard>
        </div>

        <AnimatedCard delay={800} animation="fade-up">
          <div className="bg-gradient-to-r from-sky-blue/10 to-forest-green/10 rounded-2xl p-8 border border-border/50">
            <h3 className="text-2xl font-heading font-bold mb-4 text-foreground text-center">
              How It Works
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-sky-blue text-white flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
                <h4 className="font-semibold text-foreground mb-2">Enter Location</h4>
                <p className="text-sm text-muted-foreground">Provide your coordinates via GPS, address, or map selection</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-sun-yellow text-charcoal flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
                <h4 className="font-semibold text-foreground mb-2">Get Real-time Data</h4>
                <p className="text-sm text-muted-foreground">View live sun position, optimal angles, and efficiency metrics</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-forest-green text-white flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
                <h4 className="font-semibold text-foreground mb-2">Optimize & Track</h4>
                <p className="text-sm text-muted-foreground">Adjust your panels and monitor performance improvements</p>
              </div>
            </div>
          </div>
        </AnimatedCard>
      </div>
    </section>
  );
};