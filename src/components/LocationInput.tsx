import { useState, useCallback } from "react";
import { MapPin, Navigation, Search, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface Location {
  lat: number;
  lng: number;
  name?: string;
}

interface LocationInputProps {
  onLocationChange: (location: Location) => void;
  className?: string;
}

export const LocationInput = ({ onLocationChange, className = "" }: LocationInputProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [manualCoords, setManualCoords] = useState({ lat: "", lng: "" });
  const [addressInput, setAddressInput] = useState("");
  const { toast } = useToast();
  
  const requestGeolocation = useCallback(() => {
    if (!navigator.geolocation) {
      toast({
        title: "Geolocation not supported",
        description: "Please enter coordinates manually or use the map.",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          name: "Current Location"
        };
        onLocationChange(location);
        setIsLoading(false);
        
        toast({
          title: "Location found",
          description: `Using your current location (${location.lat.toFixed(4)}, ${location.lng.toFixed(4)})`,
        });
      },
      (error) => {
        setIsLoading(false);
        let message = "Location permission denied — enter coordinates manually or drag the map marker.";
        
        if (error.code === error.PERMISSION_DENIED) {
          message = "Location permission denied — enter coordinates manually or drag the map marker.";
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          message = "Location unavailable — please try manual input.";
        } else if (error.code === error.TIMEOUT) {
          message = "Location request timed out — please try again.";
        }
        
        toast({
          title: "Location error",
          description: message,
          variant: "destructive",
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000 // 5 minutes
      }
    );
  }, [onLocationChange, toast]);
  
  const handleManualSubmit = useCallback(() => {
    const lat = parseFloat(manualCoords.lat);
    const lng = parseFloat(manualCoords.lng);
    
    if (isNaN(lat) || isNaN(lng)) {
      toast({
        title: "Invalid coordinates",
        description: "Please enter valid latitude and longitude values.",
        variant: "destructive",
      });
      return;
    }
    
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      toast({
        title: "Coordinates out of range",
        description: "Latitude must be between -90 and 90, longitude between -180 and 180.",
        variant: "destructive",
      });
      return;
    }
    
    onLocationChange({ lat, lng, name: `${lat.toFixed(4)}, ${lng.toFixed(4)}` });
    
    toast({
      title: "Location set",
      description: `Using coordinates ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
    });
  }, [manualCoords, onLocationChange, toast]);
  
  const handleAddressSearch = useCallback(async () => {
    if (!addressInput.trim()) return;
    
    setIsLoading(true);
    
    try {
      // Simple geocoding using OpenStreetMap Nominatim (free, no API key required)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(addressInput)}&limit=1`
      );
      
      if (!response.ok) throw new Error('Geocoding failed');
      
      const results = await response.json();
      
      if (results.length === 0) {
        toast({
          title: "Address not found",
          description: "Please try a different address or use coordinates.",
          variant: "destructive",
        });
        return;
      }
      
      const result = results[0];
      const location = {
        lat: parseFloat(result.lat),
        lng: parseFloat(result.lon),
        name: result.display_name.split(',')[0] // First part of address
      };
      
      onLocationChange(location);
      
      toast({
        title: "Address found",
        description: `Using ${location.name}`,
      });
    } catch (error) {
      toast({
        title: "Geocoding error",
        description: "Could not find address. Please try coordinates instead.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [addressInput, onLocationChange, toast]);
  
  return (
    <Card className={`p-6 ${className}`}>
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-heading font-semibold mb-2">Set Your Location</h3>
          <p className="text-sm text-muted-foreground">
            Choose how you'd like to set your panel location for sun tracking.
          </p>
        </div>
        
        {/* GPS Location Button */}
        <div className="space-y-3">
          <Button
            variant="location"
            size="lg"
            className="w-full"
            onClick={requestGeolocation}
            disabled={isLoading}
          >
            <Navigation className="w-4 h-4 mr-2" />
            {isLoading ? "Getting location..." : "Use my location"}
          </Button>
        </div>
        
        {/* Address Search */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">
            Search by Address
          </label>
          <div className="flex gap-2">
            <Input
              placeholder="Enter address, city, or landmark"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddressSearch()}
            />
            <Button
              variant="outline"
              onClick={handleAddressSearch}
              disabled={isLoading || !addressInput.trim()}
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        {/* Manual Coordinates */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">
            Manual Coordinates
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Input
                placeholder="Latitude"
                value={manualCoords.lat}
                onChange={(e) => setManualCoords(prev => ({ ...prev, lat: e.target.value }))}
                type="number"
                step="any"
              />
              <p className="text-xs text-muted-foreground mt-1">-90 to 90</p>
            </div>
            <div>
              <Input
                placeholder="Longitude"
                value={manualCoords.lng}
                onChange={(e) => setManualCoords(prev => ({ ...prev, lng: e.target.value }))}
                type="number"
                step="any"
              />
              <p className="text-xs text-muted-foreground mt-1">-180 to 180</p>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full"
            onClick={handleManualSubmit}
            disabled={!manualCoords.lat || !manualCoords.lng}
          >
            <MapPin className="w-4 h-4 mr-2" />
            Set Coordinates
          </Button>
        </div>
        
        {/* Sample locations for testing */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-foreground">
            Quick Test Locations
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLocationChange({ lat: 28.6139, lng: 77.2090, name: "Delhi, India" })}
            >
              Delhi, India
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLocationChange({ lat: 12.9716, lng: 77.5946, name: "Bangalore, India" })}
            >
              Bangalore, India
            </Button>
          </div>
        </div>
        
        {/* Privacy note */}
        <div className="flex items-start gap-2 p-3 bg-muted/50 rounded-lg">
          <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted-foreground">
            We only store coordinates when you give permission. Your location data stays on your device.
          </p>
        </div>
      </div>
    </Card>
  );
};