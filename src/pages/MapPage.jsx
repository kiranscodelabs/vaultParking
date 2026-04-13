import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { GoogleMap, useJsApiLoader, DirectionsRenderer } from '@react-google-maps/api';
import { ChevronLeft, Clock, Navigation } from 'lucide-react';

const containerStyle = { width: '100%', height: '100vh' };

const MapPage = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { userCoords, destination } = state || {};

    const [directions, setDirections] = useState(null);
    const [distance, setDistance] = useState('');
    const [duration, setDuration] = useState('');

    // 🛡️ API Key from .env (Ensures security)
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY
    });

    const calculateRoute = useCallback(async () => {
        if (!userCoords || !destination || !window.google) return;

        const directionsService = new window.google.maps.DirectionsService();
        try {
            const results = await directionsService.route({
                origin: new window.google.maps.LatLng(userCoords.lat, userCoords.lon),
                destination: new window.google.maps.LatLng(destination.lat, destination.lon),
                travelMode: window.google.maps.TravelMode.DRIVING,
            });

            setDirections(results);
            setDistance(results.routes[0].legs[0].distance.text);
            setDuration(results.routes[0].legs[0].duration.text);
        } catch (error) {
            console.error("Route calculation failed:", error);
        }
    }, [userCoords, destination]);

    useEffect(() => {
        if (isLoaded && userCoords && destination) {
            calculateRoute();
        }
    }, [isLoaded, userCoords, destination, calculateRoute]);

    if (!isLoaded) return (
        <div className="h-screen flex items-center justify-center bg-white text-black font-bold">
            Loading Maps...
        </div>
    );

    return (
        <div className="h-screen w-full relative bg-gray-100">
            {/* 1. TOP OVERLAY */}
            <div className="absolute top-6 left-6 right-6 z-50 flex items-center gap-4">
                <button
                    onClick={() => navigate(-1)}
                    className="bg-white p-3 rounded-full shadow-lg text-black active:scale-95 transition-transform border border-gray-100"
                >
                    <ChevronLeft size={24} />
                </button>
                <div className="flex-1 bg-white p-3.5 rounded-2xl shadow-lg flex items-center gap-3 border border-gray-100">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-sm font-bold text-gray-800 truncate">
                        {destination?.name || 'Navigating...'}
                    </span>
                </div>
            </div>

            {/* 2. GOOGLE MAP (Default Style) */}
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={{ lat: userCoords?.lat || 12.9716, lng: userCoords?.lon || 77.5946 }}
                zoom={15}
                options={{
                    disableDefaultUI: false, // Set to true if you want a cleaner "app" look
                    styles: [] // Empty array ensures default Google Map styling
                }}
            >
                {directions && (
                    <DirectionsRenderer
                        directions={directions}
                        options={{
                            polylineOptions: {
                                strokeColor: '#4285F4', // Default Google Blue
                                strokeWeight: 5,
                            },
                        }}
                    />
                )}
            </GoogleMap>

            {/* 3. INFO BOTTOM SHEET */}
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[2rem] p-6 shadow-[0_-5px_30px_rgba(0,0,0,0.1)] z-50">
                <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-6" />

                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">{destination?.name}</h2>
                        <p className="text-gray-500 text-xs font-medium">{destination?.address || 'Selected Spot'}</p>
                    </div>
                    <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg">
                        <span className="text-sm font-bold">{destination?.price || 'N/A'}</span>
                    </div>
                </div>

                <div className="flex gap-4 mb-6">
                    <div className="flex-1 bg-gray-50 p-3 rounded-xl flex items-center gap-3">
                        <Clock className="text-gray-400" size={18} />
                        <div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase">Time</p>
                            <p className="text-sm font-bold text-gray-900">{duration || '--'}</p>
                        </div>
                    </div>
                    <div className="flex-1 bg-gray-50 p-3 rounded-xl flex items-center gap-3">
                        <Navigation className="text-gray-400" size={18} />
                        <div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase">Distance</p>
                            <p className="text-sm font-bold text-gray-900">{distance || '--'}</p>
                        </div>
                    </div>
                </div>

                <button
                    className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-md shadow-md active:scale-[0.98] transition-all"
                    onClick={() => navigate('/checkout', { state: { destination, duration, distance } })}
                >
                    Confirm and Book
                </button>
            </div>
        </div>
    );
};

export default MapPage;