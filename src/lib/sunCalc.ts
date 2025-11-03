import * as SunCalc from 'suncalc';

export interface SunPosition {
  azimuth: number;
  altitude: number;
  sunrise: Date;
  sunset: Date;
  solarNoon: Date;
  tiltRecommendation: number;
  efficiencyEstimate: number;
}

export interface Location {
  lat: number;
  lng: number;
  name?: string;
}

/**
 * Calculate comprehensive sun position data for a given location and time
 */
export function calculateSunPosition(location: Location, date: Date = new Date()): SunPosition {
  const { lat, lng } = location;
  
  // Get sun position for the current time
  const position = SunCalc.getPosition(date, lat, lng);
  
  // Get sun times for the day
  const times = SunCalc.getTimes(date, lat, lng);
  
  // Convert radians to degrees and normalize azimuth
  const azimuth = (position.azimuth * 180 / Math.PI + 180) % 360;
  const altitude = Math.max(0, position.altitude * 180 / Math.PI);
  
  // Calculate optimal tilt angle based on latitude and season
  const tiltRecommendation = calculateOptimalTilt(lat, date);
  
  // Estimate efficiency based on sun altitude and panel alignment
  const efficiencyEstimate = calculateEfficiencyEstimate(altitude, azimuth, tiltRecommendation);
  
  return {
    azimuth,
    altitude,
    sunrise: times.sunrise,
    sunset: times.sunset,
    solarNoon: times.solarNoon,
    tiltRecommendation,
    efficiencyEstimate
  };
}

/**
 * Calculate optimal panel tilt angle based on latitude and season
 */
function calculateOptimalTilt(latitude: number, date: Date): number {
  const month = date.getMonth() + 1; // 1-12
  
  // Basic seasonal adjustment
  let seasonalAdjustment = 0;
  if (month >= 4 && month <= 9) {
    // Summer months: reduce tilt
    seasonalAdjustment = -15;
  } else {
    // Winter months: increase tilt
    seasonalAdjustment = 15;
  }
  
  // Base tilt is typically latitude ± seasonal adjustment
  const baseTilt = Math.abs(latitude) + seasonalAdjustment;
  
  // Constrain between 0 and 90 degrees
  return Math.max(0, Math.min(90, baseTilt));
}

/**
 * Estimate panel efficiency based on sun position and panel orientation
 */
function calculateEfficiencyEstimate(altitude: number, azimuth: number, tilt: number): number {
  // Simplified efficiency calculation
  // Real-world efficiency depends on many factors including weather, panel technology, etc.
  
  if (altitude <= 0) return 0; // No sun
  
  // Base efficiency from sun altitude (higher sun = better)
  const altitudeEfficiency = Math.sin(altitude * Math.PI / 180);
  
  // Tilt efficiency (optimal when sun altitude matches panel tilt)
  const tiltDifference = Math.abs(altitude - tilt);
  const tiltEfficiency = Math.cos(tiltDifference * Math.PI / 180);
  
  // Combined efficiency as percentage
  const combinedEfficiency = altitudeEfficiency * tiltEfficiency * 100;
  
  return Math.max(0, Math.min(100, combinedEfficiency));
}

/**
 * Generate sun path data for visualization
 */
export function generateSunPath(location: Location, date: Date = new Date()): Array<{ time: Date; azimuth: number; altitude: number }> {
  const { lat, lng } = location;
  const times = SunCalc.getTimes(date, lat, lng);
  
  if (!times.sunrise || !times.sunset) {
    return []; // Polar day/night
  }
  
  const pathPoints: Array<{ time: Date; azimuth: number; altitude: number }> = [];
  const totalMinutes = (times.sunset.getTime() - times.sunrise.getTime()) / (1000 * 60);
  const interval = Math.max(10, totalMinutes / 50); // Generate ~50 points
  
  for (let minutes = 0; minutes <= totalMinutes; minutes += interval) {
    const time = new Date(times.sunrise.getTime() + minutes * 60 * 1000);
    const position = SunCalc.getPosition(time, lat, lng);
    
    const azimuth = (position.azimuth * 180 / Math.PI + 180) % 360;
    const altitude = Math.max(0, position.altitude * 180 / Math.PI);
    
    pathPoints.push({ time, azimuth, altitude });
  }
  
  return pathPoints;
}

/**
 * Get seasonal sun paths (solstices and equinoxes)
 */
export function getSeasonalPaths(location: Location, year: number = new Date().getFullYear()) {
  const seasons = {
    'Winter Solstice': new Date(year, 11, 21), // December 21
    'Spring Equinox': new Date(year, 2, 20),   // March 20
    'Summer Solstice': new Date(year, 5, 21),  // June 21
    'Fall Equinox': new Date(year, 8, 22)      // September 22
  };
  
  const seasonalPaths: Record<string, Array<{ time: Date; azimuth: number; altitude: number }>> = {};
  
  Object.entries(seasons).forEach(([season, date]) => {
    seasonalPaths[season] = generateSunPath(location, date);
  });
  
  return seasonalPaths;
}

/**
 * Validate coordinates
 */
export function validateCoordinates(lat: number, lng: number): boolean {
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

/**
 * Format coordinates for display
 */
export function formatCoordinates(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lng).toFixed(4)}°${lngDir}`;
}