"use client";

import React, { createContext, useContext, useState } from "react";

export const POPULAR_AREAS = [
  "Indiranagar, Bengaluru",
  "Koramangala 4th Block, Bengaluru",
  "HSR Layout Sector 2, Bengaluru",
  "Jayanagar 3rd Block, Bengaluru",
  "Malleswaram, Bengaluru",
];

interface LocationContextValue {
  locationText: string;
  setLocationText: (loc: string) => void;
  detecting: boolean;
  detectLocation: () => void;
}

const LocationContext = createContext<LocationContextValue>({
  locationText: POPULAR_AREAS[0],
  setLocationText: () => undefined,
  detecting: false,
  detectLocation: () => undefined,
});

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [locationText, setLocationText] = useState(POPULAR_AREAS[0]);
  const [detecting, setDetecting] = useState(false);

  const detectLocation = () => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setLocationText(POPULAR_AREAS[0]);
      return;
    }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLocationText(
          `Near ${latitude.toFixed(3)}°, ${longitude.toFixed(3)}°`
        );
        setDetecting(false);
      },
      () => {
        setLocationText(POPULAR_AREAS[0]);
        setDetecting(false);
      },
      { timeout: 6000 }
    );
  };

  return (
    <LocationContext.Provider
      value={{ locationText, setLocationText, detecting, detectLocation }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  return useContext(LocationContext);
}
