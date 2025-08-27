import React, { useState, useEffect } from 'react'
import { LoadScript, GoogleMap, Marker } from '@react-google-maps/api'

const containerStyle = {
    width: '100%',
    height: '100%',
}

const defaultCenter = {
    lat: 28.6139,
    lng: 77.2090,
}

const LiveTracking = () => {
    const [currentPosition, setCurrentPosition] = useState(defaultCenter)

    useEffect(() => {
        const geoOptions = {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
        }

        const handlePositionUpdate = (position) => {
            const { latitude, longitude } = position.coords
            setCurrentPosition({ lat: latitude, lng: longitude })
            console.log("Updated Position:", latitude, longitude)
        }

        const handleError = (error) => {
            console.error('Geolocation error:', error)
        }

        navigator.geolocation.getCurrentPosition(handlePositionUpdate, handleError, geoOptions)
        const watchId = navigator.geolocation.watchPosition(handlePositionUpdate, handleError, geoOptions)

        return () => navigator.geolocation.clearWatch(watchId)
    }, [])

    return (
        <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={currentPosition}
                zoom={16}
            >
                <Marker position={currentPosition} />
            </GoogleMap>
        </LoadScript>
    )
}

export default LiveTracking
