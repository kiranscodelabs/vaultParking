/**
 * locationService.js
 * Senior Engineer Refactor: Switching from Nominatim to Google Geocoder
 * to resolve CORS issues and improve data accuracy.
 */

export const getCityFromCoords = (lat, lng) => {
  return new Promise((resolve, reject) => {
    // 1. Ensure the Google Maps SDK is available on the window object
    if (!window.google || !window.google.maps) {
      console.warn("Google Maps SDK not loaded yet. Using fallback.");
      return resolve("Bengaluru Central");
    }

    const geocoder = new window.google.maps.Geocoder();
    const latlng = { lat: parseFloat(lat), lng: parseFloat(lng) };

    // 2. Request address data from Google
    geocoder.geocode({ location: latlng }, (results, status) => {
      if (status === "OK") {
        if (results[0]) {
          // 3. Drill down into address components
          // We prioritize 'sublocality_level_1' for specific neighborhoods (e.g., Indiranagar)
          // then fall back to 'locality' (e.g., Bengaluru)
          const components = results[0].address_components;
          
          const neighborhood = components.find(c => 
            c.types.includes("sublocality_level_1")
          );
          
          const city = components.find(c => 
            c.types.includes("locality")
          );

          // Return the most specific name found, or the fallback
          const finalName = neighborhood?.long_name || city?.long_name || "Bengaluru Central";
          resolve(finalName);
        } else {
          resolve("Bengaluru Central");
        }
      } else {
        console.error("Geocoder failed due to: " + status);
        // Resolve with fallback even on error to keep UI stable
        resolve("Bengaluru Central");
      }
    });
  });
};