import { useState, useEffect } from 'react';

export function useMappls(mapToken) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!mapToken) {
      setError(new Error('No Mappls token provided'));
      return;
    }
    
    if (window.mappls) {
      setIsLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://apis.mappls.com/advancedmaps/api/${mapToken}/map_sdk?layer=vector&v=3.0`;
    script.async = true;
    script.defer = true;

    script.onload = () => setIsLoaded(true);
    script.onerror = () => setError(new Error('Failed to load Mappls SDK'));

    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [mapToken]);

  return { isLoaded, error };
}
