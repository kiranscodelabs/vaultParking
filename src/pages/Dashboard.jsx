import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, ChevronLeft, Car, Bike, Zap, ArrowRight, Navigation, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { GoogleMap, useJsApiLoader, Autocomplete, DirectionsRenderer, Marker } from '@react-google-maps/api';
import axios from 'axios';

const LIBRARIES = ['marker', 'places'];
const containerStyle = { width: '100%', height: '100%' };

const Dashboard = () => {
  const navigate = useNavigate();
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [routeActive, setRouteActive] = useState(false);
  const [locationName, setLocationName] = useState("Detecting location...");
  const [userCoords, setUserCoords] = useState({ lat: 12.9716, lng: 77.5946 });
  const [vehicleType, setVehicleType] = useState('Car');
  const [directionsResponse, setDirectionsResponse] = useState(null);
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [spaces, setSpaces] = useState([]);
  const [fetchingSpaces, setFetchingSpaces] = useState(true);

  const originAutocompleteRef = useRef(null);
  const destAutocompleteRef = useRef(null);
  const watchId = useRef(null);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: LIBRARIES
  });

  const fetchParkingSpaces = async () => {
    try {
      setFetchingSpaces(true);
      const response = await axios.get('http://localhost:5000/api/parking/all');
      
      // ✅ FIX 2: Backend returns plain array directly (res.json(spaces))
      // Old code: response.data.success + response.data.data  ← WRONG (keys don't exist)
      // New code: response.data is the array itself
      setSpaces(Array.isArray(response.data) ? response.data : []);

    } catch (error) {
      console.error("Error fetching spaces:", error);
      setSpaces([]);
    } finally {
      setFetchingSpaces(false);
    }
  };

  useEffect(() => {
    fetchParkingSpaces();
  }, []);

  // Get user's real location
  useEffect(() => {
    if (navigator.geolocation) {
      watchId.current = navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLocationName("Current Location");
        },
        () => setLocationName("Bengaluru, KA")
      );
    }
    return () => {
      if (watchId.current) navigator.geolocation.clearWatch(watchId.current);
    };
  }, []);

  const calculateRoute = async () => {
    const destinationPlace = destAutocompleteRef.current?.getPlace();
    const destination = destinationPlace?.geometry?.location;
    if (!destination) return alert("Select a destination");

    const directionsService = new window.google.maps.DirectionsService();
    const results = await directionsService.route({
      origin: userCoords,
      destination: destination,
      travelMode: window.google.maps.TravelMode.DRIVING,
    });
    setDirectionsResponse(results);
    setRouteActive(true);
    setIsSearchMode(false);
  };

  return (
    <div className="min-h-screen bg-bg-main text-text-base font-sans relative overflow-hidden">
      
      {/* MAP LAYER */}
      <div className="fixed inset-0 z-0">
        {(isSearchMode || routeActive) && isLoaded && (
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={userCoords}
            zoom={15}
            options={{ disableDefaultUI: true, mapId: import.meta.env.VITE_GOOGLE_MAP_ID }}
          >
            {directionsResponse && <DirectionsRenderer directions={directionsResponse} />}
            {!directionsResponse && <Marker position={userCoords} />}
          </GoogleMap>
        )}
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-[1001] p-6 bg-bg-main/80 backdrop-blur-xl border-b border-white/5 shadow-xl">
        <div className="flex items-center justify-between">
          {!isSearchMode ? (
            <>
              <div className="bg-surface p-3 rounded-2xl border border-white/5">
                <span className="text-[10px] font-bold uppercase text-gray-500">Current Location</span>
                <div className="flex items-center gap-1.5 text-text-base font-bold truncate">
                  <div className="w-2 h-2 rounded-full bg-brand animate-pulse" /> {locationName}
                </div>
              </div>
              <button onClick={() => setIsSearchMode(true)} className="w-12 h-12 bg-surface border border-white/10 rounded-full flex items-center justify-center">
                <Search size={20} className="text-brand" />
              </button>
            </>
          ) : (
            <div className="w-full bg-surface rounded-3xl p-4 border border-brand/30">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-brand" />
                <Autocomplete onLoad={ref => (destAutocompleteRef.current = ref)}>
                  <input autoFocus placeholder="Find a Parking Vault..." className="bg-transparent text-sm font-bold outline-none w-full" />
                </Autocomplete>
                <X onClick={() => setIsSearchMode(false)} size={18} className="text-gray-500" />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="relative z-10 px-6 pb-32 pt-4">
        {!isSearchMode && !routeActive && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            <div className="bg-surface border border-white/5 rounded-[2.5rem] p-8 relative overflow-hidden">
              <h1 className="text-3xl font-black italic uppercase tracking-tighter">Premium <br /> Vaults.</h1>
              <Car size={160} className="absolute -right-10 -bottom-4 opacity-10 -rotate-12 text-brand" />
            </div>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black uppercase tracking-widest text-gray-500">Nearby Spots</h4>
                {fetchingSpaces && <Loader2 className="animate-spin text-brand" size={16} />}
              </div>

              {spaces.length === 0 && !fetchingSpaces && (
                <div className="text-center text-gray-500 text-xs py-10 uppercase font-bold tracking-widest">
                  No active parking spaces found
                </div>
              )}

              <div className="flex flex-col gap-4">
                {spaces.map((space) => (
                  <div key={space._id} className="bg-surface p-5 rounded-[2rem] border border-white/5 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-bg-main rounded-2xl overflow-hidden border border-white/5">
                        {/* ✅ FIX 3: Backend stores full URL "http://localhost:5000/uploads/file.jpg"
                            Old code: `http://localhost:5000/${space.image}` → double URL: "http://...5000/http://...5000/uploads/file"
                            New code: space.image directly (already has the full URL) */}
                        <img 
                          src={space.image || 'https://via.placeholder.com/100'} 
                          className="w-full h-full object-cover"
                          alt={space.name}
                          onError={(e) => { e.target.src = 'https://via.placeholder.com/100'; }}
                        />
                      </div>
                      <div>
                        <p className="text-text-base font-black italic uppercase text-sm">{space.name}</p>
                        <p className="text-gray-500 text-[9px] uppercase font-bold mb-1 flex items-center gap-1">
                          <MapPin size={8}/> {space.address}
                        </p>
                        <div className="flex gap-3 mt-1">
                          <span className="text-[9px] font-bold text-gray-400 flex items-center gap-1">
                            <Car size={10} className="text-brand"/> ₹{space.carPrice}/hr ({space.availableCarSlots} left)
                          </span>
                          <span className="text-[9px] font-bold text-gray-400 flex items-center gap-1">
                            <Bike size={10} className="text-brand"/> ₹{space.bikePrice}/hr ({space.availableBikeSlots} left)
                          </span>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => navigate('/map', { state: { destination: space } })} 
                      className="p-3 bg-bg-main rounded-full group-hover:bg-brand transition-colors flex-shrink-0"
                    >
                      <ArrowRight size={18} className="group-hover:text-black" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {/* VEHICLE SHEET (Shows during search) */}
        <AnimatePresence>
          {isSearchMode && (
            <motion.div 
              initial={{ y: "100%" }} 
              animate={{ y: 0 }} 
              exit={{ y: "100%" }} 
              className="fixed bottom-0 left-0 right-0 bg-surface rounded-t-[3rem] p-8 border-t border-white/10 z-[1002]"
            >
              <div className="grid grid-cols-3 gap-4 mb-8">
                {['Car', 'Bike', 'EV'].map(v => (
                  <button 
                    key={v} 
                    onClick={() => setVehicleType(v)} 
                    className={`p-4 rounded-2xl border ${vehicleType === v ? 'border-brand bg-brand/5' : 'border-white/5 opacity-40'}`}
                  >
                    {v === 'Car' ? <Car className="mx-auto mb-2" /> : v === 'Bike' ? <Bike className="mx-auto mb-2" /> : <Zap className="mx-auto mb-2" />}
                    <span className="text-[10px] font-black uppercase">{v}</span>
                  </button>
                ))}
              </div>
              <button onClick={calculateRoute} className="w-full bg-brand text-black py-4 rounded-2xl font-black uppercase tracking-widest">
                Initiate Trajectory
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Dashboard;
