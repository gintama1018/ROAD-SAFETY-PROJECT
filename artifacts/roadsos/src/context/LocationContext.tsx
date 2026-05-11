import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export interface LocationState {
  lat: number | null;
  lng: number | null;
  accuracy: number | null;
  loading: boolean;
  error: string | null;
  permissionDenied: boolean;
}

interface LocationContextType extends LocationState {
  retry: () => void;
}

const LocationContext = createContext<LocationContextType>({
  lat: null,
  lng: null,
  accuracy: null,
  loading: true,
  error: null,
  permissionDenied: false,
  retry: () => {},
});

export function LocationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LocationState>({
    lat: null,
    lng: null,
    accuracy: null,
    loading: true,
    error: null,
    permissionDenied: false,
  });

  const getLocation = () => {
    setState(s => ({ ...s, loading: true, error: null }));

    if (!navigator.geolocation) {
      setState({
        lat: null,
        lng: null,
        accuracy: null,
        loading: false,
        error: "Geolocation is not supported by this browser.",
        permissionDenied: false,
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setState({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
          loading: false,
          error: null,
          permissionDenied: false,
        });
      },
      (err) => {
        setState({
          lat: null,
          lng: null,
          accuracy: null,
          loading: false,
          error: err.message,
          permissionDenied: err.code === 1,
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
      }
    );
  };

  useEffect(() => {
    getLocation();
  }, []);

  return (
    <LocationContext.Provider value={{ ...state, retry: getLocation }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  return useContext(LocationContext);
}
