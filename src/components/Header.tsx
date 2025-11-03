import { Sun, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SettingsMenu } from "./SettingsMenu";

interface HeaderProps {
  isLocationActive?: boolean;
}

export const Header = ({ isLocationActive = false }: HeaderProps) => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="w-full bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3 hover-glow">
          <div className="w-10 h-10 rounded-full sun-gradient flex items-center justify-center transition-transform duration-300 hover:scale-110">
            <Sun className="w-6 h-6 text-charcoal transition-transform duration-300 hover:rotate-12" />
          </div>
          <div>
            <h1 className="text-xl font-heading font-bold text-foreground">
              Solar SunTracker
            </h1>
            <p className="text-xs text-muted-foreground">
              Accurate Sun Position & Panel Alignment
            </p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => scrollToSection('tracker')}
            className="text-sm text-muted-foreground hover:text-foreground hover-lift transition-all duration-300 py-2 px-3 rounded-md hover:bg-accent/50"
          >
            Tracker
          </button>
          <button 
            onClick={() => scrollToSection('dashboard')}
            className="text-sm text-muted-foreground hover:text-foreground hover-lift transition-all duration-300 py-2 px-3 rounded-md hover:bg-accent/50"
          >
            Dashboard
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="text-sm text-muted-foreground hover:text-foreground hover-lift transition-all duration-300 py-2 px-3 rounded-md hover:bg-accent/50"
          >
            About
          </button>
        </nav>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="icon" 
            className={`transition-all duration-300 hover:scale-110 ${
              isLocationActive 
                ? 'text-sky-blue shadow-soft hover:shadow-medium animate-pulse hover-glow' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Navigation className={`w-4 h-4 transition-transform duration-300 ${isLocationActive ? 'drop-shadow-sm animate-pulse' : ''}`} />
          </Button>
          <SettingsMenu />
        </div>
      </div>
    </header>
  );
};