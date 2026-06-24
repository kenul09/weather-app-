import { useState, useCallback } from 'react';

interface GeolocationState {
  isLoading: boolean;
  error: string | null;
}

export const useGeolocation = () => {
  const [state, setState] = useState<GeolocationState>({
    isLoading: false,
    error: null,
  });

  const getCurrentPosition = useCallback((): Promise<GeolocationPosition> => {
    return new Promise((resolve, reject) => {
      if (!('geolocation' in navigator)) {
        const err = new Error('Geolocation is not supported by this browser.');
        setState({
          isLoading: false,
          error: err.message,
        });
        reject(err);
        return;
      }

      setState({
        isLoading: true,
        error: null,
      });

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setState({
            isLoading: false,
            error: null,
          });

          resolve(position);
        },
        (error) => {
          setState({
            isLoading: false,
            error: error.message,
          });

          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        }
      );
    });
  }, []);

  return {
    ...state,
    getCurrentPosition,
  };
};